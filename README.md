# SkyLux: web de inspección fotovoltaica con drones e IA

**Web publicada:** https://granizocieza-cmyk.github.io/skylux-web/

> **SkyLux es una empresa ficticia.** Esta web forma parte de nuestro trabajo de la asignatura **Emprendimiento aplicado a la Robótica**, de 1.º de **Ingeniería Robótica Software**. Es una demostración: el formulario no envía ni guarda datos, y las cifras y las imágenes son ilustrativas.

## La empresa (ficticia)

En el trabajo planteamos una empresa tecnológica que inspecciona plantas fotovoltaicas con drones y un software propio de inteligencia artificial y visión artificial. Los drones sobrevuelan la planta con cámara térmica y visual, y el software localiza grietas, puntos calientes, roturas, suciedad y fallos en sensores. Después sitúa cada fallo en un mapa de la instalación con su gravedad y su coste estimado.

- **Clientes:** empresas de mantenimiento fotovoltaico y propietarios de plantas de 1 a 50 MW.
- **Modelo de negocio:** suscripción B2B. Para captar los primeros clientes se ofrece el *Programa Primera Inspección*: inspección gratuita de hasta 5 MW a cambio de ceder los datos para mejorar el software.
- **Operación:** el software planifica las rutas y analiza las imágenes de forma automática. Los vuelos los supervisan pilotos certificados, conforme a la normativa de AESA.

Los objetivos de la empresa, como el 95 % de precisión o la reducción de pérdidas, son metas del plan de negocio, no resultados medidos. Por eso la web no los presenta como logros.

## Qué hay en la web

- **Hero** con una pasada de inspección térmica animada que marca tres anomalías con su gravedad.
- **Cómo funciona:** tres pasos (vuelo, análisis con IA e informe) que se despliegan uno a uno al hacer scroll.
- **Qué detectamos:** tabla de fallos con la cámara que los detecta y lo que provocan.
- **Programa Primera Inspección:** condiciones de la oferta y formulario de solicitud (modo demostración).
- **Calculadora de pérdidas:** estima cuánto dinero se pierde al año por fallos no detectados (potencia × horas × % de pérdida × precio de la energía).
- **App e informe**, **equipo y pilotos**, y **páginas legales** de ejemplo (aviso legal, privacidad y cookies).

## Cómo está hecha

- HTML, CSS y JavaScript sin frameworks ni proceso de compilación.
- Tipografía [Archivo](https://github.com/Omnibus-Type/Archivo) (licencia SIL OFL), alojada en el propio repositorio. La web no carga nada de servidores externos ni usa cookies.
- Diseño adaptado a móvil, accesible con teclado y lector de pantalla, y compatible con la preferencia de movimiento reducido.
- Imágenes en WebP, con versiones reducidas para móvil (`srcset`).
- Las fotografías están generadas con IA. Las que simulan resultados de una inspección llevan la etiqueta «Ejemplo ilustrativo».
- Revisada con Playwright en escritorio, tablet y móvil.

## Estructura

```
index.html                 Página principal
aviso-legal.html           Páginas legales de ejemplo
privacidad.html
cookies.html
css/styles.css             Estilos
js/hero.js                 Menú y pasada térmica del hero
js/secciones.js            Pasos con scroll, formulario y calculadora
img/                       Imágenes (WebP) y favicon
fonts/                     Fuente Archivo y su licencia
```

## Verla en local

Al ser una web estática, basta con servir la carpeta:

```
python -m http.server 8000
```

y abrir http://localhost:8000.
