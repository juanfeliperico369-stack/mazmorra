// Markdown sencillo a HTML, suficiente para los documentos del proyecto.
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lin = s => { const c = []; s = esc(s).replace(/`([^`]+)`/g, (_, x) => `\u0001${c.push(x) - 1}\u0001`); s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>'); return s.replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${c[i]}</code>`); };
export function md(t) { const L = t.split('\n'), o = []; let i = 0; const esLista = s => /^\s*([-*]|\d+\.)\s/.test(s);
  while (i < L.length) { const s = L[i]; if (!s.trim()) { i++; continue; } let m;
    if (s.startsWith('```')) { const b = []; i++; while (i < L.length && !L[i].startsWith('```')) b.push(L[i++]); i++; o.push(`<pre>${esc(b.join('\n'))}</pre>`); }
    else if ((m = /^(#{1,4}) (.*)/.exec(s))) { o.push(`<h${m[1].length}>${lin(m[2])}</h${m[1].length}>`); i++; }
    else if (/^---+$/.test(s)) { o.push('<hr>'); i++; }
    else if (s.startsWith('|')) { const f = []; while (i < L.length && L[i].startsWith('|')) f.push(L[i++].slice(1, -1).split('|').map(x => x.trim())); const [a, , ...r] = f; o.push(`<div class="t"><table><thead><tr>${a.map(x => `<th>${lin(x)}</th>`).join('')}</tr></thead><tbody>${r.map(q => `<tr>${q.map(x => `<td>${lin(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); }
    else if (s.startsWith('>')) { const b = []; while (i < L.length && L[i].startsWith('>')) b.push(L[i++].replace(/^> ?/, '')); o.push(`<blockquote>${md(b.join('\n'))}</blockquote>`); }
    else if (esLista(s)) { const n = /^\s*\d/.test(s), b = []; while (i < L.length && L[i].trim() && (esLista(L[i]) || /^\s/.test(L[i]))) { if (esLista(L[i])) b.push(L[i].replace(/^\s*([-*]|\d+\.)\s/, '')); else b[b.length - 1] += ' ' + L[i].trim(); i++; } o.push(`<${n ? 'ol' : 'ul'}>${b.map(x => `<li>${lin(x)}</li>`).join('')}</${n ? 'ol' : 'ul'}>`); }
    else { const b = []; while (i < L.length && L[i].trim() && !/^(#|\||>|```|---)/.test(L[i]) && !esLista(L[i])) b.push(L[i++]); if (!b.length) b.push(L[i++]); o.push(`<p>${lin(b.join(' '))}</p>`); } } return o.join('\n'); }
