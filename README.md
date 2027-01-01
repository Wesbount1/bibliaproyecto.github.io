# 📖 Biblia (Múltiples Versiones) – Proyecto Estático

Una interfaz web minimalista y rápida para consultar la **Santa Biblia en español** con múltiples traducciones. Este proyecto nace con el fin de ofrecer una navegación fluida entre libros y capítulos, optimizada para la lectura, el estudio personal y la presentación en pantalla grande (ideal para iglesia).

## ✨ Características principales

- **11 versiones de la Biblia en español:**
  - Reina Valera 1960 (RVR1960)
  - Nueva Versión Internacional (NVI)
  - Nueva Biblia de las Américas (NBLA)
  - Nueva Traducción Viviente (NTV)
  - Dios Habla Hoy 1994 (DHH94)
  - Dios Habla Hoy Inicial (DHH94I)
  - La Biblia de las Américas (LBLA)
  - Reina Valera Actualizada 2015 (RVA2015)
  - Reina Valera Contemporánea (RVC)
  - Traducción en Lenguaje Actual (TLA)
  - Traducción en Lenguaje Actual Inicial (TLAI)

- **Lector dinámico:** Una sola página (`capitulo.html`) carga cualquier libro y capítulo desde archivos `.js` organizados por versión en la carpeta `data/`, sin necesidad de crear un HTML por capítulo.
- **Selector de versión:** Cambia entre traducciones desde el buscador o mientras lees un capítulo, tanto en el menú lateral como en un botón flotante.
- **Menú lateral tipo app:** Desplegable desde la izquierda con todos los libros y sus capítulos, navegación rápida tipo aplicación móvil.
- **Modo Presentación:** Pantalla completa con versículos en tamaño gigante, fondo oscuro y contraste optimizado para proyectar en pantalla grande (iglesia, templo, estudio grupal). Incluye navegación con flechas, teclado (ESC para salir) y ajuste automático de tamaño según la longitud del versículo.
- **Diseño responsivo:** Se adapta a celulares, tablets y computadoras.
- **Arquitectura estática:** Carga ultra rápida, sin base de datos, sin backend. Funciona abriendo los archivos HTML directamente en el navegador.
- **Conversor de versiones:** Incluye una herramienta para procesar archivos JSON de otras versiones y convertirlos al formato del proyecto.

## 🚀 Tecnologías utilizadas

- **HTML5 / CSS3** — Interfaz limpia, responsiva y moderna.
- **JavaScript (Vanilla)** — Lógica de carga dinámica de capítulos, menú desplegable, selector de versión y modo presentación.
- **JSON/JS de datos** — Los versículos están en archivos `.js` dentro de `data/[version]/` (formato: array de capítulos, cada uno con array de versículos y títulos de sección).

## 📁 Estructura del proyecto

```
Biblia/
├── index.html              # Página de inicio
├── buscador.html           # Selector de libros con versión
├── capitulo.html           # Lector dinámico + menú + modo presentación + selector de versión
├── style.css               # Estilos globales
├── README.md               # Documentación del proyecto
├── favicon.jpeg
├── herramienta-conversor.html   # Conversor JSON→JS (múltiples versiones)
├── herramienta.html                 # Formateador Bíblico PRO
├── herramientaparaponertodomasrapido.html  # Inyector de Versículos HTML
├── data/                   # Versiones organizadas por carpeta
│   ├── rvr1960/            # Reina Valera 1960 (66 libros .js)
│   ├── nvi/                # Nueva Versión Internacional (66 libros)
│   ├── nbla/               # Nueva Biblia de las Américas (66 libros)
│   ├── ntv/                # Nueva Traducción Viviente (66 libros)
│   ├── dhh94/              # Dios Habla Hoy 1994 (75 libros - incluye deuterocanónicos)
│   ├── dhh94i/             # Dios Habla Hoy Inicial (75 libros - incluye deuterocanónicos)
│   ├── lbla/               # La Biblia de las Américas (66 libros)
│   ├── rva2015/            # Reina Valera Actualizada 2015 (66 libros)
│   ├── rvc/                # Reina Valera Contemporánea (66 libros)
│   ├── tla/                # Traducción en Lenguaje Actual (66 libros)
│   └── tlai/               # Traducción en Lenguaje Actual Inicial (78 libros)
├── img/
│   ├── biblia.jpeg
│   ├── fondoazul.avif
│   ├── fondonegro.webp
│   └── atardecer.avif
```

## 🖥️ Cómo usar

1. Clona o descarga este repositorio.
2. Abre `index.html` en tu navegador.
3. Haz clic en **"Ir a leer la biblia"** para ver la lista de libros.
4. Selecciona la **versión** que prefieras en el selector.
5. Selecciona un libro y capítulo.
6. Para **modo presentación**, haz clic en el botón **▣** (arriba a la derecha) mientras lees un capítulo.
7. Para cambiar de versión mientras lees, usa el botón **📚** o el selector dentro del menú lateral.

> No requiere servidor, base de datos ni instalación. Funciona totalmente estático.

## ⚠️ Nota del desarrollador (Estado del Proyecto)

Este proyecto se encuentra actualmente en fase **Beta**.

> **Importante:** Este código no fue escrito completamente por mí (Jahzeel), ya que aún estoy aprendiendo JavaScript. Utilicé **VibeCode (IA)** para crear partes importantes del proyecto, como `capitulo.html` —un archivo HTML que en gran parte es un script para indexar todos los libros `.js` de la carpeta `data/` y mostrarlos dinámicamente en el navegador sin necesidad de crear una página por cada capítulo.

Los textos bíblicos de la versión RVR1960 fueron obtenidos de [josevladimir/bible-json](https://github.com/josevladimir/bible-json). Las demás versiones provienen de [mrk214/bible-data-es-spa](https://github.com/mrk214/bible-data-es-spa) y fueron convertidas al formato del proyecto usando la herramienta incluida.

---

> "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia" — 2 Timoteo 3:16 (RVR1960)
