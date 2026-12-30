# historia-del-hombre-triste

**La silla de enfrente**, una historia animada en dos partes.

![Tomás, Clara, Lucía y la niña Clara](personajes-nuevos.jpg)

Todas las mañanas, Tomás sirve dos cafés. Uno es para él. El otro se enfría frente a una silla vacía: su esposa murió hace cuatro años y su hija no le habla desde esa noche. Hasta que una tarde alguien abre la puerta de su taller.

Cada parte es un video vertical (1080 × 1920, 30 cuadros por segundo) de casi un minuto. Aquí está el programa que los hace: dibuja cada cuadro, genera las voces, toca la música y arma el video. Los videos terminados no se guardan aquí.

## Hacer un video

```bash
python3 voz2/pipe.py 1                                 # voces de la parte 1
./build.sh 1 La-silla-de-enfrente-parte-1.mp4          # música, dibujo y video: queda en videos/
./revisar.sh videos/La-silla-de-enfrente-parte-1.mp4 trabajo/revision
```

Para la parte 2 se usa `2` en lugar de `1`. Si cambia una frase del guion, hay que repetir los pasos desde las voces. Si solo cambia un dibujo, `./build.sh 1 nombre.mp4 "7 8"` vuelve a dibujar esos trozos (son 16, del 0 al 15).

## Qué necesita

- Node.js con Playwright y Chromium
- ffmpeg
- fluidsynth con los sonidos FluidR3_GM (paquete `fluid-soundfont-gm` en Debian y Ubuntu)
- Python 3 con numpy, scipy, onnx y onnxruntime

Probado con Node.js 22 y Python 3.13.

## Qué hay en cada archivo

| Archivo | Qué tiene |
| --- | --- |
| `p1/`, `p2/` | Guion (`story.js`) y escenas (`scenes.js`) de cada parte |
| `gente.js`, `cuerpo.js` | Personajes: `T` Tomás, `L` Lucía, `M` Clara (su esposa), `C` Clara (la niña). `N` es el narrador |
| `cosas.js`, `fondos.js` | Objetos y lugares |
| `base.js`, `guion.js`, `motor.js`, `comun.js` | Dibujo, tiempos, cámara, títulos y subtítulos |
| `voz2/` | Voces. `python3 voz2/pipe.py prueba` comprueba que la voz sigue siendo la misma |
| `audio.py`, `musica.py`, `sonidos.py` | Mezcla, música y efectos |
| `hoja.js` | Muestra cuadros sueltos: `node hoja.js 1 salida.jpg 6 .3 "tazas:0.1,0.9"` |
| `personajes.js`, `foto.js`, `prueba.html` | Hoja de personajes: `node foto.js prueba.html personajes-nuevos.jpg 1080 1350 personajes.js` |
| `rend.js`, `build.sh` | Dibujan los cuadros y arman el video |
| `revisar.sh`, `saltos.py`, `oir.py` | Revisan el video: volumen, errores, saltos y si se entiende cada frase |

## Voz y letras

- Voz: modelo [Paradee 8M v1.3](https://huggingface.co/sahilmahendrakar/Paradee-8M-v1.3), voz `em_alex`, licencia Apache 2.0 (`voz2/LICENSE-paradee.txt`). Los valores de `VC` en `voz2/pipe.py` no se cambian, para que la voz sea siempre la misma. Un personaje nuevo lleva una letra nueva.
- Letras: Baloo 2, Caveat y Alegreya, licencia SIL Open Font 1.1 (`fuentes/OFL-*.txt`).
