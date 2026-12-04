# Beagentry

Miniagencia: webs para negocios, agentes automatizados y labs. La web publica
es un PORTFOLIO y no anuncia precios — el porque, en el punto Legal de abajo.
El generador de webs de cliente (`generar.mjs`) sigue manejando los tres
escalones de 200 / 350 / 600 en `config.json`, que es otra cosa: eso va en el
presupuesto que se le manda a un cliente, no publicado en beagentry.com.

- **Marca (2026-10-15).** Mismo nombre, identidad nueva: isotipo de una «b»
  de fuste y cuenco con un punto naranja (la señal), tinta `#14161B`, papel
  `#F6F4EF`, señal `#FF5A1F`, Inter en negrita para titulares. TODO sale de
  `tools/marca.py` (SVG en `docs/marca/`, `logo.png`, `favicon.svg`,
  `apple-touch-icon.png`, `og.png`); si se toca una cota, se regenera todo.
  El fuste y el anillo van en trazados distintos (con evenodd en uno solo, el
  solape sale hueco) y el fuste se mete dentro del anillo (si solo se tocan,
  queda una costura fina). La portada pasó de portfolio oscuro a página
  comercial clara (con modo oscuro), SIN precios: la decisión legal de abajo
  sigue en pie. Lo anterior está en `archivo/` (no se publica). Beagentry OS
  (`../beagentry-os`) usa el mismo isotipo y el naranja como acento.
- **Blanco y negro (2026-12-02).** Portada, legal y marca pasan a minimalista:
  tinta `#0A0A0A`, papel `#FFFFFF`, gris `#8C8C8C`, lineas de 1 px `#EAEAEA`,
  sin naranja (el punto de la «b» va del color de la letra), titulares en peso
  500, botones en pildora y sin sombras. Los labs (`vela/`, `motor/`,
  `turbofan/`, etc.) y Beagentry OS siguen con la paleta anterior.
- **Marketing System (2026-12-03).** La portada deja de ser la de la agencia y pasa a
  presentar solo Beagentry Marketing System, con el logo nuevo de la «B» (trazos en
  `docs/marca/sprite.svg`, `logo.svg`, `simbolo.svg`; favicon, `logo.png`, `og.png` y
  `apple-touch-icon.png` regenerados). Los botones «Descargar» llevan, de momento, a
  `docs/proximamente/` (aviso «Próximamente» + servidor de Discord). La dirección está en
  `window.APP_URL`, al principio del `<body>` de `docs/index.html`. Cuando se publique la
  app, cámbiala por la descarga de GitHub Releases
  (`releases/latest/download/Beagentry-Marketing-System-Setup.exe`, mismo nombre de
  archivo en cada release «latest») y pon versión y tamaño en la línea `.req` del hero.
  Las capturas de la app están en `docs/marketing-system/`. Sigue SIN precios.
  La portada anterior está en `archivo/index-2026-12-agencia.html`.
- **Beta privada (2026-12-04).** «Próximamente» tiene el bloque «Quiero ser beta tester»
  (lleva al Discord, donde se pide acceso) y «Ya tengo código» → `docs/beta/`. Ahí el
  beta tester mete su código BETA-XXXX-XXXX y, si vale, aparece la descarga: el enlace al
  instalador va cifrado con cada código (AES-GCM + PBKDF2) y se descifra en el navegador.
  `node beta/generar.cjs <url-instalador> [n]` crea los códigos (lista PRIVADA en
  `Escritorio/Beagentry/Beagentry beta/`, nunca en el repo) y regenera `docs/beta/index.html`;
  regenerar invalida los anteriores. Para cerrar la beta: `node beta/generar.cjs <url> 0`.
  El instalador está en la release `beta-0.2.0` de GitHub (pública en el repo, pero no
  enlazada desde la web).
- `captacion/` — prospecto → gancho verificado → demo → llamada. Ver su README.
- `docs/` — TODO lo publico. Es lo que sirve Hostinger en beagentry.com (via la rama `hostinger`, ver Alojamiento abajo; repo `ok2iatool-coder/Beagentry-Solutions`). Dentro: `index.html` + `logo.png` (la web de la agencia, correo ok2iatool@gmail.com), `vela/` (producto ficticio, agente de WhatsApp) y `shadow-blade/` (copia estatica de `../shinobi-scroll`: tres modelos 3D con scroll; si cambia el original, volver a copiar index.html, main.js, assets/ y vendor/), `motor/` (el Le Rhone 9C de `escuela/obras/lerhone9c` con despiece animado; three.js propio en `motor/vendor/`) y `nova-engine/` (el editor 3D compilado, ver abajo), mas `legal/` (aviso legal, privacidad y cookies) y `fuentes/` (las tipografias, servidas desde aqui y no desde Google).
- La galeria "Avances" de la web se rellena en la lista `AVANCES` al principio del script de `docs/index.html`; los enlaces son relativos para que valgan en localhost, Pages y Hostinger.
- **Legal, y por que la web NO tiene precios.** La portada tenia tres
  escalones (200 / 350 / 600), un embudo de pago con Bizum y un
  `ProfessionalService` con tres `Offer` en los datos estructurados. Todo eso
  se quito el 2026-09-15 **a proposito**: anunciar tarifa publica es ejercer
  una actividad economica, y eso obliga a darse de alta y a publicar titular,
  NIF y domicilio (art. 10 LSSI). Mientras no haya alta, la web es un
  **portfolio**: ensena trabajos y no vende nada, y asi no tiene que publicar
  ningun dato personal. **No devolver los precios sin hablarlo**: si vuelven,
  vuelve tambien el aviso legal completo (el bloque JSON-LD con las tres
  ofertas esta en el historial de git).
  - `publicar.mjs` lo vigila solo: recorre `docs/` buscando precios en euros,
    `Offer`, `priceRange`, Bizum o enlaces de Stripe, y **se niega a publicar**
    si encuentra alguno y la pagina legal no tiene aviso legal. Las demos de
    cliente (`docs/demo/`) estan excluidas: son webs de otro negocio, con su
    propio legal dentro. Valvula de escape: `--sin-revisar-legal`.
  - `docs/legal/` es una sola pagina con tres apartados anclados: privacidad,
    cookies y uso. Enlazada desde el pie de TODAS las paginas; las de labs no
    tenian pie y se les puso uno.
  - **Esta web no usa cookies**, asi que no lleva banner: no hay analitica ni
    pixeles. Lo unico que se guarda en el navegador es `nova-engine.autosave`
    en localStorage (la escena del editor, exenta por el art. 22.2 LSSI) y esta
    declarado.
  - Por eso mismo las tipografias se sirven desde `docs/fuentes/` y ya no desde
    `fonts.googleapis.com`: pedirlas a Google manda la IP del visitante a un
    tercero de EE. UU. sin avisarle, y entonces la frase "no cedemos tus datos"
    seria falsa. Son fuentes VARIABLES, un binario por familia cubre todos los
    pesos: 216 KB en vez de los 852 KB que salen de descargar un fichero por
    peso. Si alguna pagina nueva necesita otra familia, se anade ahi, no por
    `<link>` a Google.
  - El JSON-LD de las cuatro obras apunta a `#autor` (una `Organization` a
    secas). Antes era `#negocio`, un `ProfessionalService` con precios; al
    quitarlo se habrian quedado cuatro `creator` colgando de un `@id`
    inexistente.

- **SEO.** `docs/robots.txt` y `docs/sitemap.xml` (las seis paginas reales, legal incluida),
  y en la portada datos estructurados JSON-LD: `Organization` (como autor de
  los trabajos) mas `WebSite`. Aqui hubo un `ProfessionalService` con los tres
  escalones como `Offer`; se retiro al pasar la web a portfolio, ver el punto
  Legal de arriba. El `<title>` era la palabra "Beagentry" a secas — ahora
  lleva el gancho.
  Todas las hijas llevan ya `canonical`: el sitio se sirve a la vez desde
  GitHub Pages y desde beagentry.com, y sin canonical Google tiene que elegir
  el original por su cuenta. El de `nova-engine/` lo reinyecta
  `tools/publicar-nova.mjs`, porque vite reescribe su `index.html` en cada
  compilacion; el de `shadow-blade/` hay que volver a ponerlo si se recopia
  desde `shinobi-scroll`.
  `docs/og.png` (1200x630) es la vista previa al compartir: antes se mandaba el
  logo cuadrado de 1254x1254 con una tarjeta `summary_large_image`, que lo
  recorta por arriba y por abajo. Se regenera con `python beagentry/tools/og.py`;
  ojo, `logo.png` tiene fondo BLANCO y hay que invertirlo como hace la web con
  `filter:invert(1)`, que es justo lo que ese script explica.

- `clientes/*.json` + `plantillas/` + `generar.mjs` — generador de webs de negocio local con pagina de activacion (Bizum + Stripe) y legal. Salida en `salida/<slug>/`. `--final` quita la barra de demo.
- `config.json` — datos de la agencia: Bizum, WhatsApp, enlaces de Stripe, escalones de precio. Los campos vacios salen como aviso al generar.
- `serve.mjs` — puerto 5190. Raiz = `docs/`, detras `salida/`. `/demos` lista lo generado.
- `docs/turbofan/` — la banda **Labs** de la portada: el turbofan de
  `escuela/obras/turbofan/` girando de fondo mientras se hace scroll. `motor.js`
  es el visor de `turbofan-web/main.js` recortado (mismos materiales por nombre,
  mismos shaders de flujo y llama) con dos cambios de fondo:
  - **la camara no hace el recorrido de Blender.** Los once planos cortos
    contaban el motor por dentro, pero cortaban el ritmo de la pagina. Aqui el
    motor entra lejos y pequeno (21 m, un 18 % del ancho) y se te viene encima
    segun sube de vueltas (12,5 m, un 39 %), dando una vuelta de 95 grados.
    El arco va de -70 a +25 grados de azimut **a proposito**: en el programa de
    Blender todos los planos con la seccion abierta caen entre -32 y +18, que
    es el lado por el que esta cortado el motor. Barrer mas alla lo ensena por
    su lado ciego.
  - **el motor no arranca ni se para.** El scroll recorre solo el estiron, del
    fotograma 440 al 570: el regimen sube del 22 % al 98 % sin un hueco muerto.
    Ojo con ampliar esa ventana — del 360 al 440 el motor esta PLANO a ralenti
    y pasado el 570 vuelve a aplanarse, asi que estirarla regala pista a que no
    pase nada. El tope duro son 600: en el 601 el programa apaga la seccion.
    Seccion, flujo y luces interiores van siempre puestas: de lejos, un
    fuselaje blanco cerrado no cuenta nada.
  - **la pista mide 220vh** (180vh en movil), poco mas de una pantalla de
    scroll. Con 420vh el mismo estiron se hacia el doble de largo.

  Dos relojes: el scroll elige el fotograma, y el tiempo real integra el giro de
  los ejes. Por eso el fan sigue girando aunque pares de scrollear.

  Trampas ya resueltas, por si se toca:
  - el `.glb` son **37 MB**, asi que la banda se carga en diferido y la portada
    pinta sin esperarlo. Se pide con un pantallazo de antelacion;
  - el disparador NO puede ser solo un `IntersectionObserver`: en una pestana
    estrangulada no llega a dispararse nunca y la banda se queda en "cargando"
    para siempre. Hay tres disparadores para lo mismo (observador, scroll y un
    reloj de 800 ms), y el reloj es ademas lo que PARA el bucle al salir;
  - el avance se lee **una vez por fotograma dentro del bucle**, no en el evento
    `scroll`: asi no puede perderse un evento ni quedarse con un estado viejo;
  - se regenera copiando `turbofan-web/modelo/` y `turbofan-web/vendor/`.

- `docs/demo/encaje/` — **Encaje, el producto ficticio nuevo: un configurador
  de armarios a medida** para una carpinteria inventada (Carpinteria Aldama).
  El cliente mueve cuatro cotas y elige acabado e interior; el mueble se rehace
  en 3D, y con el el plano acotado, la hoja de corte y el precio.

  Lo que lo sostiene es que **todo sale de UNA lista de piezas**. `encaje.js`
  recibe la configuracion y devuelve las piezas con su sitio y su medida;
  `escena.js` pone una caja por pieza, `alzado.js` dibuja esas mismas piezas de
  frente y de perfil, y el precio suma esas mismas piezas. Por eso no puede
  ensenarse un mueble que el taller no sabe cortar: si en la pantalla hay una
  balda, en el despiece hay una balda.

  El motor es puro (ni DOM ni three.js), asi que lo ejecuta Node:

      "C:/Users/rdmat/tools/node-v24.19.0-win-x64/node.exe" docs/demo/encaje/test.mjs

  8.208 comprobaciones sin red. No comprueban "que no reviente": comprueban que
  el mueble sea CONSTRUIBLE — que ninguna pieza atraviese a otra, que nada se
  salga del hueco medido, que cada corte salga de un tablero de 2750x1830, que
  las puertas tapen el frente, que el precio sea la suma de sus partidas y que
  el plan de corte se pueda cortar — todas las piezas colocadas, ninguna fuera
  del tablero, hueco para el disco entre dos piezas y ninguna girada cuando el
  material tiene veta. La mayoria salen de un barrido de 480 armarios al azar
  con semilla fija.

  Las cotas y la tarifa (ficticia) viven enteras en `catalogo.js`; el motor no
  tiene ni un numero magico. Las reglas que mandan son de carpinteria, no de
  gusto: una balda de 19 mm se comba pasados los 900 mm de luz (por eso el
  armario se parte en cuerpos), una percha mide 52 cm (por eso con poco fondo
  no hay barra que valga) y la guia de una corredera roba 6 o 9 cm de fondo
  (por eso un armario de correderas de 60 se queda sin barra, y lo dice). Cuando
  algo no cabe **el configurador lo cambia y lo explica**, que es justo lo que
  hace un carpintero al otro lado del telefono.

  **El plan de corte (`corte.js`) y lo que encontro.** La cuarta pestana coloca
  las piezas sobre tableros de verdad y dibuja uno por uno lo que se lleva el
  operario a la seccionadora. Dos reglas que no son adorno: el corte es de
  GUILLOTINA, de canto a canto, porque una seccionadora no sabe hacer una L (un
  encaje tipo tetris seria mas bonito y el taller no podria cortarlo); y con
  veta —roble, nogal— las piezas NO se giran, o el mueble parece de segunda
  mano. En melamina lisa si.

  Esto se hizo buscando un ahorro que **no existe**: se midio si ordenar las
  piezas de mayor a menor antes de colocarlas ahorraba tableros, y no ahorra
  ninguno. Lo que salio al medir es mas util:

  - **la regla del 15 % de merma se queda corta en el 49 % de los armarios**
    (medido sobre los 480 del barrido), y en el peor caso faltan TRES tableros;
  - **la merma real media es del 31 %**, no del 15. Con corte pasante y veta,
    un lateral de 2420 deja 310 mm de tablero muertos a lo largo;
  - en el armario de catalogo eso son 130 € de roble que no estaban en la
    cuenta, sobre un mueble de 2.132 €: un 6 % del precio de venta, y el
    cliente no lo paga — la merma sale del margen del taller.

  Por eso el numero de tableros del despiece ya no es `m2 * 1,15`: es el plan
  colocado. Y por eso `ACABADOS` tiene ahora dos precios, `precio` (lo que se
  factura) y `coste` (lo que cuesta el tablero al taller), que es contra el que
  se mide el dinero perdido.

  Detalles del algoritmo, por si se toca: es un empaquetado glotón con lista de
  huecos libres y corte de guillotina, eligiendo el hueco que mejor ajusta por
  el lado corto. Se hacen DOS pasadas —colocando primero las piezas grandes y
  siguiendo el orden del despiece— y se queda la mejor, porque medido sobre 480
  armarios la pasada "primero las grandes", que es la del manual, sale peor 11
  veces: un metodo glotón no garantiza el minimo. Las dos juntas tardan 0,3 ms,
  asi que se recalcula en cada golpe de deslizador.

  Trampas ya resueltas, por si se toca:
  - **va en `docs/demo/` a proposito.** Ensena euros, y `publicar.mjs` se niega
    a publicar precios fuera de las demos de cliente (ver el punto Legal). Ahi
    dentro esta excluido, y la pagina avisa en el pie de que el taller y la
    tarifa son inventados;
  - el zocalo se corta **por cuerpos**. De una pieza salia un frente de tres
    metros, y de un tablero de 2750 no sale. Lo caza la comprobacion de que
    toda pieza quepa en el tablero;
  - las hojas correderas **solapan**, asi que el numero de hojas no es dividir:
    de exigir hoja <= 1200 sale n >= (ancho - solape) / (1200 - solape);
  - encuadrar la camara no es alejarse: el cono depende de la forma del lienzo,
    y en un panel apaisado es el ALTO el que corta. Se reencuadra tambien al
    cambiar de tamano la ventana;
  - el SVG del plano ocupa la caja entera (`width:100%;height:100%` con
    viewBox): asi entra siempre y no hay que hacer scroll para leer una cota.

- `docs/escaparate/` — **el escaparate del laboratorio, pensado para grabarlo.**
  Una columna de 620 px con la portada, seis fichas (turbofan, Le Rhone 9C,
  Phantom 4, el plegable, ORION V7 y la torre) y el cierre; cada una ocupa una
  pantalla entera. Sin dependencias: HTML, CSS y siete `.webp` que suman 232 kB.
  Las fotos las prepara `python beagentry/tools/escaparate_img.py`, que recorta
  cada render de `escuela/obras/` a su pieza — los de control salen con la pieza
  flotando en un fondo enorme y cada uno con un margen distinto — y los baja a
  1400 px.

  Se graba con el mismo `tools/reel.mjs` que la portada:

      REEL_URL=https://beagentry.com/escaparate/ REEL_LISTO=__escaparate         node beagentry/tools/reel.mjs --vertical

  Lo que hay que respetar si se toca:
  - **el alto de cada seccion lo pone el script con `innerHeight`**, no `100svh`.
    En el Chrome que usa el grabador `svh` vale menos que `innerHeight`, y con
    `svh` cada ficha se iba descolocando un poco mas que la anterior hasta que
    la sexta entraba por la mitad;
  - **nada se anima con `transition`.** El avance sale del scroll y se escribe
    en `--e0..--e3` una vez por fotograma, asi que el grabador puede parar en
    cualquier punto y la captura es exactamente la de ese punto. La pagina
    publica `window.__grabar()` para eso, y `window.__escaparate` como aviso de
    que ya esta montada;
  - **el bucle se para solo** cuando el scroll deja de moverse. Con un `rAF`
    eterno, Chrome no daba nunca la pagina por pintada y las capturas fallaban;
  - **el grabador no da el cuadro que pide.** Medido sobre sus propias
    capturas: se le piden 540x960 y el viewport sale 590x1049; de ahi captura
    los 590 de ancho enteros pero solo los 960 primeros pixeles de alto, y los
    mete en 1080x1920. O sea que **recorta un 8 % por abajo y estira un 9 % a lo
    alto** — y eso vale para todo lo que se grabe con `reel.mjs`, no solo para
    esta pagina. Consecuencia practica aqui: abajo del todo no puede ir nada que
    importe, y por eso el "desliza" de la portada va a un 12 % del borde y no
    pegado a el.

- `tools/publicar-nova.mjs` — recompila Nova Engine con `--base=./` y lo deja en
  `docs/nova-engine/` con la barra de autoria reinyectada (vite reescribe el
  index.html en cada compilacion, por eso hace falta el script). En la copia
  publica sale "API offline": guardar y exportar necesitan el servidor del 5180.
- `tools/render_lerhone.py` — video del despiece del motor para Instagram:

      "C:/Users/rdmat/tools/blender-4.5.13-windows-x64/blender.exe" -b         --python beagentry/tools/render_lerhone.py -- video/lerhone9c.mp4 1080 1920 10

  Vertical, EEVEE, unos minutos. Un 5o argumento con un numero de fotograma
  saca un PNG suelto en vez del video, para revisar encuadre sin renderizar todo.
  Trampa ya resuelta: el exportador de glTF deja el origen de las 103 piezas en
  el mismo punto, asi que el despiece se calcula con el centro de la caja de
  cada pieza, no con `matrix_world.translation`.
- **Alojamiento: Hostinger, desplegado desde Git (2026-12-02).** beagentry.com
  lo sirve Hostinger (plan Business, sitio beagentry.com, LiteSpeed). DNS en
  Hostinger: `A @ 92.113.18.142` y `CNAME www beagentry.com` (TTL 300). Antes
  apuntaban a GitHub Pages (185.199.108-111.153 y `ok2iatool-coder.github.io`);
  para volver atras basta con restaurar esos valores y `docs/CNAME`.
  - La rama **`hostinger`** del repo es `docs/` como raiz, GENERADA con
    `git subtree split --prefix docs` y empujada a la fuerza: no se toca a mano.
    En hPanel > Sitios web > beagentry.com > GIT esta conectada con
    implementacion automatica: cada push a esa rama se despliega en
    `public_html` en ~1 min. No hay claves ni contrasena FTP en ningun sitio.
  - Ojo: el primer despliegue NO salio con "Redistribuir" (solo guarda la
    configuracion); lo disparo un push a la rama.
  - NO usar la IP `2.57.91.91` que sugiere Hostinger al editar el registro A:
    es su CDN y servia la web antigua en cache. La del servidor es la
    `92.113.18.142` (la misma del FTP).
  - `.github/workflows/hostinger.yml` (espejo por FTP) queda como plan B y solo
    se lanza a mano. Tiene `FTP_HOST` y `FTP_USER` en los secretos; `FTP_PASS`
    no esta puesto.
  - GitHub Pages sigue sirviendo `docs/` en `ok2iatool-coder.github.io/Beagentry-Solutions/`,
    ya sin dominio propio. Los `canonical` apuntan a beagentry.com.
- `publicar.mjs` — **la forma de actualizar la web. Sin zips.** Un comando:

      node beagentry/publicar.mjs "que has cambiado"

  Revisa lo legal, hace commit y push de main y regenera la rama `hostinger`;
  Hostinger la despliega solo en ~1 min. `--solo-hostinger` solo regenera la
  rama (si se hizo el commit a mano). OJO: hace `git add -A`, asi que se lleva
  tambien lo que haya sin seguimiento (`presentacion/`, `redes/`...).

  Plan B por FTP: si existe `ftp.json` (copiar de `ftp.ejemplo.json`, no se sube
  al repo), ademas manda **solo los ficheros que cambiaron**, comparando huellas
  en `.ftp-estado.json`. Banderas: `--solo-git`, `--solo-ftp`, `--todo`.

## El ciclo, de principio a fin

1. Editas lo que sea en `docs/`.
2. `node beagentry/publicar.mjs "que has cambiado"`.
3. Hostinger despliega la rama `hostinger` en ~1 min. Ningun zip de por medio.

Pendiente: en `generar.mjs` falta `ctx.jsonld = jsonLd(b, ctx)` antes de renderizar (el bloque JSON-LD sale vacio). Y el video vertical para Instagram no esta hecho.

## Prospeccion (`prospeccion/`)

Lista de negocios espanoles con Instagram y web rota, para vender por DM. Hecha el
2026-09-07: `radar-2026-09-07.{json,csv}` (266 filas, categorias A rota a la vista /
B caida o error / C mejorable) y `radar.html` (la misma lista con filtros y boton de
copiar el DM; publicada como artifact "Radar Beagentry"). Como se hizo, para repetirlo:

1. Overpass, toda Espana: `nwr["website"]["contact:instagram"]` -> 3.236 negocios.
2. `audit.mjs osm.json audit.json` (UA movil; `CONC=8 TIMEOUT=25000` si la red da
   timeouts falsos; `--dns-result-order=ipv4first`). Filtrar bancos, colegios, museos,
   asociaciones y nombres/dominios repetidos.
3. `recheck.mjs` sobre los dudosos con UA de escritorio (muros anti-bots, SPAs).
4. `ig.mjs`: existencia y seguidores leyendo las og: con UA `facebookexternalhit/1.1`.
5. Abrir en el Browser a 375 px todo lo que huela a fallo visual y ESPERAR 7 s antes de
   medir (`innerWidth > 500` = miniatura, `innerText < 250` = vacia). La mitad de los
   sospechosos estaban bien; "pie antiguo" o "jQuery viejo" no son ganchos.
6. `merge.mjs` cruza todo y saca la lista. Los enlaces profundos que dan 404 con la raiz
   viva van a C ("enlace antiguo"), no son gancho.
