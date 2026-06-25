# StockKids

Sistema profesional de gestión de stock para tienda de ropa infantil - Trabajo Práctico Universitario (Sprint 1)

## Características destacadas

- **Diseño profesional y moderno**: Interfaz limpia, minimalista y altamente usable
- **Experiencia de usuario mejorada**: Microinteracciones, estados de carga, validaciones en tiempo real
- **Diseño responsivo**: Optimizado para móviles y desktop
- **Accesibilidad**: Enfoque en estándares de accesibilidad web
- **Retroalimentación visual**: Estados de éxito, error y advertencia claros

## Tecnologías utilizadas

- **Backend**: Node.js + Express
- **ORM**: Prisma
- **Base de datos**: MySQL
- **Frontend**: HTML5 + CSS3 + JavaScript Vanilla (sin frameworks)
- **Tipografía**: Inter (Google Fonts) para mejor legibilidad
- **Iconos**: SVG inline optimizados

## Estructura de carpetas

```
/StockKids
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── frontend/
│   │   ├── index.html
│   │   ├── css/
│   │   │   └── style.css
│   │   └── js/
│   │       └── app.js
│   └── backend/
│       ├── index.js
│       ├── routes/
│       │   └── productos.routes.js
│       ├── controllers/
│       │   └── productos.controller.js
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── migrations/
│       └── middlewares/
│           └── validaciones.js
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

## Mejoras de diseño implementadas

### Paleta de colores refinada
- **Primario**: #1e293b** - Texto principal (gris azulado oscuro)
- ** #64748b** - Texto secundario (gris azulado medio)
- ** #94a3b8** - Texto tenue (gris azulado claro)
- ** #ff8a65** - Color de acento (coral suave, cálido y profesional)
- ** #10b981** - Éxito (verde esmeralda)
- ** #ef4444** - Error (rojo brillante pero suave)
- ** #f59e0b** - Advertencia (ámbar)
- ** #f8f9fa** - Fondos (gris casi blanco)
- ** #e2e8f0** - Bordes (gris muy claro)

### Tipografía mejorada
- Fuente **Inter** de Google Fonts para excelente legibilidad en pantallas
- Jerarquía tipográfica clara (h1-h6, párrafos, textos de ayuda)
- Espaciado óptimo entre líneas y letras

### Componentes de interfaz
- **Tarjetas elevadas**: Con sombras suaves y efectos hover
- **Botones con estados**: Hover, active, focus con transiciones suaves
- **Formularios mejorados**: Validación en tiempo real, estados de error y éxito
- **Modales animados**: Entrada suave con fade-in
- **Indicadores de stock**: Badges visuales con códigos de color intuitivos
- **Estados de carga**: Spinners y esqueletos profesionales
- **Estados vacíos y de error**: Diseños informativos y amigables

### Experiencia de usuario
- Microinteracciones en todos los elementos interactivos
- Transiciones suaves y naturales entre estados
- Feedback inmediato para acciones del usuario
- Navegación intuitiva con atajos de teclado (ESC para cerrar modales)
- Diseño orientado a tareas frecuentes de gestión de inventario

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Crear archivo `.env` basado en `.env.example` y configurar la conexión a MySQL
4. Ejecutar las migraciones de Prisma:
   ```bash
   npm run prisma:migrate
   ```
5. Iniciar el servidor:
   ```bash
   npm run dev
   ```
6. Abrir en el navegador: `http://localhost:3001`

## Diseño y usabilidad

### Principios de diseño aplicados
- **Jerarquía visual clara**: Los elementos más importantes destacan naturalmente
- **Consistencia**: Patrones de diseño uniformes en toda la aplicación
- **Feedback inmediato**: Toda acción del usuario recibe respuesta visual
- **Prevención de errores**: Validaciones en tiempo real y confirmaciones para acciones críticas
- **Recuperación de errores**: Mensajes claros y acciones sugeridas para corregir problemas
- **Flexibilidad y eficiencia**: Diseño que sirve tanto a usuarios nuevos como experimentados

### Paleta de colores con propósito
- El coral suave (#FF8A65) se usa para acciones primarias y elementos importantes
- Los verdes indican éxito y estados positivos
- Los rojos indican errores o estados críticos (como stock agotado)
- Los grises neutros mantienen la enfoque en el contenido
- Los colores de advertencia llaman la atención sin ser alarmantes

## Endpoints de la API

- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener un producto por ID
- `POST /api/productos` - Crear un nuevo producto
- `PUT /api/productos/:id` - Actualizar un producto existente
- `DELETE /api/productos/:id` - Eliminar un producto

## Modelo de Producto

- `id` (autoincremental)
- `nombre` (string, obligatorio)
- `categoria` (string)
- `talle` (string)
- `color` (string)
- `precio` (decimal, obligatorio, > 0)
- `stock` (entero, obligatorio, >= 0)
- `createdAt` / `updatedAt`

## Validaciones del backend

- Campos obligatorios: nombre, categoria, talle, color, precio, stock
- Strings no vacíos ni solo espacios
- Precio numérico y mayor a 0
- Stock entero y mayor o igual a 0
- Manejo de errores con códigos HTTP apropiados (200, 201, 400, 404, 500)

## Funcionalidades del frontend

1. Listado de productos en tarjetas profesionales con visualización clara de información
2. Formulario para crear nuevo producto con validación en tiempo real
3. Formulario para editar producto existente (carga los datos actuales)
4. Eliminación de producto con confirmación y animación
5. Manejo de errores y estados de carga profesionales (spinners, esqueletos, mensajes informativos)
6. Diseño responsivo que se adapta a móviles y tablet
7. Indicadores visuales de stock (verde para disponibilidad, rojo para agotado)
8. Accesos rápidos y atajos de teclado para mejorar la productividad
9. Sin frameworks. Todo en JavaScript vanilla, usando fetch, manipulación directa del DOM

## Licencia

ISC