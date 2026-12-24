# tienda-whatsapp

Catálogo online con buscador, filtros, carrito y pedidos por WhatsApp. Hecho con Vue 3, Vite y Tailwind CSS.

Proyecto de portfolio. No tiene backend: los productos están en un archivo JSON y el pedido se envía abriendo un enlace `wa.me` con el mensaje armado.

## Demo

- Link a la demo: _pendiente_
- Capturas: _pendiente_

## Funcionalidades

- Listado de productos con imagen, nombre, precio (en guaraníes) y categoría.
- Buscador por nombre y filtro por categoría, con aviso cuando no hay resultados.
- Carrito: agregar, quitar, cambiar cantidades y ver el total.
- El carrito se guarda en `localStorage` y se mantiene al recargar.
- Formulario con nombre, retiro o delivery, y dirección si es delivery.
- Validación: no se envía un pedido vacío ni sin los datos obligatorios.
- Diseño responsive para celular y computadora.

## Tecnologías

- Vue 3 (Composition API)
- Vite
- Tailwind CSS

## Instalación

Requisitos: Node.js 18 o superior.

```bash
git clone <url-del-repo>
cd tienda-whatsapp
npm install
cp .env.example .env   # opcional: cambiar el número de WhatsApp de prueba
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Configuración

- **Productos:** editar `src/data/products.json`. Cada producto tiene `id`, `name`, `price` (entero, en Gs.), `category`, `image` y `description`.
- **Número de WhatsApp:** variable `VITE_WHATSAPP_NUMBER` en `.env`. Se usa un número de prueba por defecto; no publicar datos personales.

## Estructura

```
src/
├── App.vue                  # Layout, búsqueda y filtros
├── components/
│   ├── ProductCard.vue
│   ├── ProductFilters.vue
│   └── CartPanel.vue        # Carrito y formulario de pedido
├── composables/
│   └── useCart.js           # Estado del carrito + localStorage
├── data/
│   └── products.json
└── utils/
    ├── format.js            # Formato de precios en Gs.
    └── whatsapp.js          # Armado del mensaje y URL de wa.me
```

## Licencia

Uso libre para fines educativos y de portfolio.
