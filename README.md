# Pesos & Pesos — Guía de instalación

## Cómo subir la web (sin saber programar)

### Paso 1: Crear cuentas gratuitas

1. **GitHub**: Entrá a https://github.com y creá una cuenta gratuita (podés hacerlo con Google).
2. **Vercel**: Entrá a https://vercel.com y creá una cuenta gratuita (usá la misma cuenta de Google/GitHub).

---

### Paso 2: Subir los archivos a GitHub

1. En GitHub, hacé click en el botón verde **"New"** para crear un nuevo repositorio.
2. Ponele el nombre `pesosypesos`.
3. Dejalo en **Public** y hacé click en **Create repository**.
4. Una vez creado, hacé click en **"uploading an existing file"** (o "subir un archivo existente").
5. **Arrastrá TODA la carpeta `pesosypesos`** a esa pantalla.
6. Hacé click en **"Commit changes"** (botón verde abajo).

---

### Paso 3: Deployar en Vercel

1. Entrá a https://vercel.com/dashboard
2. Hacé click en **"Add New Project"**
3. Elegí **"Import Git Repository"** y seleccioná `pesosypesos`
4. Vercel detecta automáticamente que es Next.js — no tocás nada
5. Hacé click en **Deploy**
6. En 2 minutos, tu web está online con una URL del tipo `pesosypesos.vercel.app`

---

### Paso 4: Conectar tu dominio (opcional)

1. Comprá `pesosypesos.com.ar` en NIC Argentina: https://nic.ar (cuesta ~$3.000/año)
2. En Vercel, entrá a tu proyecto → **Settings** → **Domains**
3. Agregá `pesosypesos.com.ar`
4. Vercel te da unas instrucciones para configurar el DNS en NIC Argentina (es copiar y pegar)

---

## Cómo agregar noticias nuevas

Todas las noticias están en el archivo `lib/articles.js`.

Para agregar una noticia nueva, copiá este bloque y pegalo al principio del array `ARTICLES`:

```javascript
{
  id: 'nombre-unico-sin-espacios',        // identificador único, sin espacios ni mayúsculas
  tag: 'dolar',                           // dolar / bonos / acciones / campo / bancos / impuestos / ipos / precios / creditos / licitacion
  tagLabel: 'Dólar',                      // el texto que aparece en el badge
  title: 'El título de la noticia',
  deck: 'El resumen en una o dos líneas que aparece debajo del título.',
  date: '17 may 2025',
  time: '09:00',
  section: 'dolar',                       // mismas opciones que tag
  featured: true,                         // true = aparece en portada, false = solo en su sección
  explain: {
    title: '¿Qué es esto?',
    text: 'Explicación en lenguaje simple para que cualquier persona entienda de qué trata la nota.'
  },
  keys: [
    { label: 'Dato 1', value: '$1.234' },
    { label: 'Dato 2', value: '▲ +0.5%' },
    { label: 'Dato 3', value: 'Info' }
  ],
  body: `<p>Primer párrafo de la nota.</p>
<p>Segundo párrafo. Podés usar <strong>negritas</strong> así.</p>`,
  disclaimer: 'Esta nota es informativa. No constituye asesoramiento financiero.'
},
```

Guardás el archivo, y al hacer deploy en Vercel la web se actualiza automáticamente.

---

## Cómo actualizar los datos del ticker y las cotizaciones

Los datos de cotizaciones están en `lib/articles.js` en estas constantes:
- `TICKER_ITEMS` — la barra de datos que corre arriba
- `INDICATORS` — los 6 cuadros de indicadores clave
- `DOLAR_TABLE` — la tabla de tipos de cambio

Modificar esos valores y hacer deploy actualiza los datos.

---

## Estructura del proyecto

```
pesosypesos/
├── pages/
│   ├── _app.js         ← configuración general
│   └── index.js        ← página principal
├── components/
│   ├── Ticker.js       ← barra de cotizaciones
│   ├── Sidebar.js      ← columna lateral derecha
│   └── ArticleModal.js ← ventana emergente de noticias
├── lib/
│   └── articles.js     ← TODAS las noticias y datos
├── styles/
│   └── globals.css     ← diseño visual completo
├── package.json
└── next.config.js
```

---

## Soporte

Si algo no funciona, pedile ayuda a Claude en claude.ai con este mensaje:
> "Estoy intentando deployar el proyecto Pesos & Pesos en Vercel y me aparece este error: [pegá el error aquí]"
