package main

// Lo común de la ventana propia: el puente con la página, el seguro y la prueba automática.
// La página solo puede pedir cuatro cosas: abrir una dirección https, guardar su copia de seguridad, la pantalla completa y la tira sobre la barra.
// El seguro: la primera vez se anota que la ventana va a abrir. Si el sistema la tumba antes de cargar, la vez siguiente se usa el navegador.

import (
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"strings"
	"time"
)

const titulo = "Mazmorra Final"

var marca string // archivo del seguro: «0» intentó y no cargó, «1» ya funciona

func segura(casa string) bool {
	marca = filepath.Join(casa, "ventana.estado")
	b, err := os.ReadFile(marca)
	if err != nil {
		os.WriteFile(marca, []byte("0"), 0o600)
	}
	return err != nil || string(b) == "1"
}

// Se pone antes de que cargue la página; ENVIAR es la forma de hablar de cada sistema
const puenteJS = `(function(){var p=function(m){try{ENVIAR}catch(e){}};
window.AndroidApp={barra:function(v){p('b'+(v?1:0))},guardar:function(n,t){p('g'+n+'\n'+t);return 'Descargas'}};
window.open=function(u){p('a'+u);return null};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[target=_blank]');if(a){e.preventDefault();p('a'+a.href)}},true);
document.addEventListener('keydown',function(e){if(e.key==='F11'){e.preventDefault();p('f')}},true);
window.addEventListener('load',function(){p('l')});
PRUEBA})()`

const pruebaJS = `window.addEventListener('load',function(){setTimeout(function(){var n=+(localStorage.getItem('mazmorra.prueba')||0)+1;localStorage.setItem('mazmorra.prueba',n);
p('t'+(window.Mazmorra&&document.querySelector('.menu')?'BIEN':'MAL')+' vez='+n+' letra='+document.fonts.check('20px Mazmorra')+' ventana='+innerWidth+'x'+innerHeight)},1500)});`

func puente(enviar string) string {
	pr := ""
	if os.Getenv("MAZMORRA_PRUEBA") != "" {
		pr = pruebaJS
	}
	return strings.Replace(strings.Replace(puenteJS, "ENVIAR", enviar, 1), "PRUEBA", pr, 1)
}

var nombreSano = regexp.MustCompile(`^mazmorra-final-[a-z0-9-]{1,40}\.json$`)

// Atiende lo que pide la página. completa cambia la pantalla completa; cerrar termina el programa (solo en la prueba).
func atender(m string, completa func(), barra func(bool), cerrar func()) {
	if m == "" {
		return
	}
	switch m[0] {
	case 'a':
		if strings.HasPrefix(m, "ahttps://") && !strings.ContainsAny(m, " \"'\n\r\\") {
			abrirFuera(m[1:])
		}
	case 'g':
		p := strings.SplitN(m[1:], "\n", 2)
		if len(p) == 2 && nombreSano.MatchString(p[0]) {
			if h, err := os.UserHomeDir(); err == nil {
				d := filepath.Join(h, "Downloads")
				if s, err := exec.Command("xdg-user-dir", "DOWNLOAD").Output(); err == nil && runtime.GOOS == "linux" && len(s) > 1 {
					d = strings.TrimSpace(string(s))
				}
				os.MkdirAll(d, 0o755)
				os.WriteFile(filepath.Join(d, p[0]), []byte(p[1]), 0o600)
			}
		}
	case 'l':
		os.WriteFile(marca, []byte("1"), 0o600)
	case 'f':
		completa()
	case 'b':
		barra(m == "b1")
	case 't':
		if f := os.Getenv("MAZMORRA_PRUEBA"); f != "" {
			os.WriteFile(f, []byte(m[1:]+"\n"), 0o600)
			go func() { time.Sleep(3 * time.Second); cerrar() }()
		}
	}
}
