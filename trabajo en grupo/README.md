# cochesmvj - Plataforma de Venta de Coches de Segunda Mano

## 📋 Descripción

Sitio web completo y funcional de venta de coches de segunda mano con **arquitectura multi-página**. Cada sección es una página HTML independiente con navegación fluida entre ellas.

**Páginas disponibles:**
- `index.html` - Página de inicio con ofertas destacadas
- `catalogo.html` - Catálogo con filtros avanzados
- `ofertas.html` - Ofertas especiales con descuentos
- `vender.html` - Formulario para publicar anuncios
- `tasacion.html` - Calculadora de valor de vehículos
- `financiacion.html` - Opciones de financiamiento
- `contacto.html` - Formulario de contacto e información

## 🎨 Características de Diseño

- Tema oscuro moderno con colores verde neón (#00d4aa)
- **Imágenes reales de coches** desde Unsplash (URLs públicas)
- Interfaz completamente responsive
- Navegación fluida entre páginas
- Gradientes y transiciones suaves
- Cards interactivas con efectos hover
- Grid layouts adaptables

## 🛠️ Estructura del Proyecto

```
proyecto/
├── index.html              # Página de inicio
├── catalogo.html           # Catálogo con filtros
├── ofertas.html            # Ofertas especiales
├── vender.html             # Publicar anuncio
├── tasacion.html           # Valoración gratuita
├── financiacion.html       # Opciones de financiación
├── contacto.html           # Contacto e información
├── css/
│   └── styles.css          # Estilos compartidos
├── js/
│   ├── data.js             # Datos de vehículos compartidos
│   ├── inicio.js           # Scripts página inicio
│   ├── catalogo.js         # Scripts página catálogo
│   ├── ofertas.js          # Scripts página ofertas
│   ├── vender.js           # Scripts página vender
│   ├── tasacion.js         # Scripts página tasación
│   ├── financiacion.js     # Scripts página financiación
│   └── contacto.js         # Scripts página contacto
└── README.md               # Este archivo
```

## 🚀 Características

### Página de Inicio
- Búsqueda principal
- Ofertas destacadas
- Artículos más vistos

### Catálogo
- Filtrar por marca, combustible y cambio
- Ordenar por precio y kilometraje
- Visualización en grid responsive

### Ofertas Especiales
- Vehículos con descuentos
- Ordenados por mayor descuento

### Vender tu Coche
- Formulario completo de publicación
- Validación básica de campos
- Pasos guiados

### Tasación
- Calculadora de valor de vehículos
- Basada en marca, modelo, km y estado

### Financiación
- 3 opciones de financiamiento
- Simulador de cuotas interactivo
- Cálculos de intereses reales

### Contacto
- Formulario de contacto
- Información de ubicación
- Datos de contacto

## 🚗 Datos de Vehículos

**10 vehículos con imágenes reales incluidas:**
- BMW Serie 3 (€19.900)
- Toyota Prius (€15.800)
- Seat León (€9.900)
- Renault Kadjer (€18.700)
- Volkswagen Golf (€21.500)
- Ford Focus (€13.200)
- Mercedes Clase C (€22.100)
- Audi A3 Sportback (€23.400)
- BMW X5 (€35.800)
- Tesla Model 3 (€38.900)

## 💾 Uso

1. Abre cualquier archivo `.html` en tu navegador
2. Navega usando el menú superior
3. Todos los formularios funcionan (simulan envío)
4. Los filtros buscan en tiempo real

## 📱 Funcionalidades Interactivas

✅ Navegación multi-página  
✅ Filtros dinámicos en catálogo  
✅ Búsqueda de vehículos  
✅ Calculadora de financiación  
✅ Calculadora de tasación  
✅ Formularios funcionales  
✅ Imágenes reales de coches  
✅ Diseño 100% responsive  

## 📁 Archivos Compartidos

- `data.js` - Datos de todos los vehículos
- `styles.css` - Estilos globales reutilizables

## 🎯 Cómo Navegar

Todas las páginas tienen el mismo navbar con enlaces activos que muestran qué página estás visitando.

## 🔧 Personalización

Para agregar nuevos vehículos, edita `js/data.js`:

```javascript
{
    id: 11,
    marca: 'Audi',
    modelo: 'A4',
    año: 2021,
    km: 35000,
    combustible: 'Gasolina',
    cambio: 'Auto',
    precio: 26500,
    precioOriginal: 31000,
    ciudad: 'Madrid',
    descuento: 14,
    imagen: 'https://images.unsplash.com/photo-...', // URL de imagen
    destacado: false,
    nuevo: false,
    popular: false,
    vistas: 1200
}
```

## 🖼️ Imágenes

Las imágenes vienen de URLs públicas de Unsplash de alta calidad:
- Carga automática sin necesidad de almacenar archivos locales
- Perfectas para demostración del proyecto
- Reemplazables con URLs reales

## 📝 Notas

- Proyecto **100% vanilla** (HTML, CSS, JavaScript puro)
- Sin frameworks ni dependencias externas
- Font Awesome para iconos
- Completamente funcional para uso educativo
- Multi-página para mejor organización

## 📄 Licencia

Proyecto educativo DAW (Desarrollo de Aplicaciones Web)

---

**Desarrollado como trabajo en grupo** | 2026 | cochesmvj.es

