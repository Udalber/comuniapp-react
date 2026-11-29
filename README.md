# ComuniApp React — Librería Virtual Comunitaria

Front-end en **React (Vite)** para la Electiva *Desarrollo de aplicaciones web* (Ibero).  
Réplica del flujo Figma/Django con **API mock** vía Axios (opción 1 del plan Actividad 4).

## Stack

- React 19 + Vite
- React Router (rutas y navegación)
- Context API + Hooks (`useState`, `useEffect`, `useContext`, `useReducer`)
- Axios (cliente HTTP con adapter mock `/api`)
- **Swagger UI** en `/swagger` (especificación OpenAPI en `public/openapi.yaml`)
- CSS con tokens del UI Kit Figma (`#1b6b5a`, Inter)

**Repo:** https://github.com/Udalber/comuniapp-react

## Arranque local

```bash
cd comuniapp-react
npm install
npm run dev
```

Abre la URL que imprima Vite (por defecto http://localhost:5173/).

### Usuario demo

- Correo: `demo@comuniapp.co`
- Contraseña: `comuniapp123`

## Flujo a probar

1. Landing → buscar / explorar catálogo  
2. Filtros por categoría y estado  
3. Detalle → agregar al carrito  
4. Carrito → checkout (login si hace falta)  
5. Dirección → pago simulado → resumen → confirmación  
6. Mis pedidos / Mi cuenta  

## Estructura

```
src/
  api/          Axios (auth, books, orders)
  components/   Navbar, Footer, BookCard, CheckoutSteps
  context/      AuthContext, CartContext (useReducer)
  mock/         seed + store (localStorage)
  pages/        pantallas Figma
  styles/       design.css + layout.css
```

## Próximo bloque (fuera de este MVP)

- Documento Word APA (conceptos React/Swagger/Axios…)
- Django REST + Swagger
- Publicar en GitHub / deploy
