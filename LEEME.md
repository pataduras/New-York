# Nueva York 2027

Guía de viaje para el celular, con y sin internet.

## Probarla en la computadora
Descomprimí la carpeta y hacé doble clic en `index.html`.

## Publicarla en GitHub Pages
Todos los archivos van sueltos, sin carpetas.
1. Entrá al repositorio `New-York` con la cuenta `pataduras`.
2. **Add file** > **Upload files** y arrastrá los 21 archivos. Los que ya existen se reemplazan solos.
3. **Commit changes**. En uno o dos minutos se actualiza `https://pataduras.github.io/New-York/`

## Dejarla lista sin internet
En cada celular, con wifi, antes de viajar:
1. Abrí la dirección en Chrome (Android) o Safari (iPhone).
2. Agregala a la pantalla de inicio.
3. Abrila desde el ícono, entrá a **Datos** y esperá a que diga «Lista».
4. Probala en modo avión.

## Cambiar algo
| Quiero cambiar | Archivo |
|---|---|
| Horarios, notas, avisos, subtes | `viaje.js` |
| Descripción de un lugar | `lugares.js` |
| Textos de Moverse y Datos | `ayuda.js` |
| Frases en inglés | `ingles.js` |
| Colores y tamaños | `estilo.css` |

Después de cada cambio, en `sw.js` subí el número de `VERSION` (`nyc-5` pasa a `nyc-6`): así los celulares bajan lo nuevo.

Para sacar una parada, borrá su línea `{h:"...",l:"..."}` en `viaje.js`. Si la parada siguiente dice `ir:["pie"]`, agregale `de:"lugar"` con el nombre de una parada que ya tenga ese tramo en `rutas.js`, o cambialo por `ir:["sub",0,[...]]`. Ante la duda, dejala y marcala con `op:1` (opcional).
