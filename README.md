# SistemaTickets - Sistema de Venta de Tickets

Frontend de un sistema de venta de tickets de eventos, estilo SuperTicket, construido con React 18, TypeScript, Vite, TailwindCSS y más.

## 🚀 Características

- ✅ Diseño moderno y responsive
- ✅ Navegación completa con React Router
- ✅ State management con Zustand
- ✅ Server state con TanStack Query
- ✅ Sistema de autenticación (login/registro)
- ✅ Carrito de compras
- ✅ Panel de administración
- ✅ Búsqueda y filtrado de eventos
- ✅ UI Components reutilizables
- ✅ Animaciones y transiciones suaves

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **TailwindCSS** - Framework CSS
- **React Router DOM** - Enrutamiento
- **Zustand** - State management global
- **TanStack Query** - State del servidor
- **Lucide React** - Íconos
- **Axios** - Cliente HTTP
- **clsx & tailwind-merge** - Clases condicionales

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── layout/          # Header, Footer, MobileMenu
│   ├── ui/              # Componentes UI base
│   ├── home/            # Componentes de la página principal
│   └── shared/          # Componentes compartidos
├── pages/               # Páginas de la aplicación
├── store/               # Zustand stores (auth, cart, ui)
├── hooks/               # Custom hooks
├── services/            # Configuración de API
├── types/               # Tipos TypeScript
├── utils/               # Utilidades
├── App.tsx              # Componente principal con rutas
├── main.tsx             # Punto de entrada
└── index.css            # Estilos globales
```

## 🚦 Instalación

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 📝 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Características del Diseño

### Design Tokens

- **Colores**: Sistema de colores basado en HSL
- **Tipografía**: Escala de 14px a 36px
- **Espaciado**: Sistema consistente de padding/margin
- **Border Radius**: 0.5rem (8px) por defecto

### Componentes UI

- **Button**: 5 variantes (primary, secondary, outline, ghost, destructive)
- **Card**: 3 variantes (default, elevated, outlined)
- **Input**: Con label, error, helper text e iconos
- **Modal**: Con animaciones y accesibilidad
- **Badge**: 6 variantes de color
- **LoadingSpinner**: 3 tamaños

## 🔐 Autenticación

El sistema incluye autenticación simulada:

- **Email de usuario**: `usuario@test.com`
- **Email de admin**: `admin@test.com`
- **Contraseña**: Cualquiera (demo)

## 📄 Páginas

### Públicas
- `/` - Home
- `/eventos` - Listado de eventos
- `/evento/:id` - Detalle de evento
- `/login` - Login/Registro

### Privadas
- `/checkout` - Proceso de compra
- `/mis-compras` - Historial de compras
- `/admin` - Panel de administración (solo admin)

## 🎯 Funcionalidades

### Usuario
- ✅ Búsqueda de eventos
- ✅ Filtrado por categoría
- ✅ Vista de detalle de evento
- ✅ Carrito de compras
- ✅ Proceso de checkout
- ✅ Login/Registro
- ✅ Mis compras

### Administrador
- ✅ Panel de control
- ✅ Gestión de eventos (CRUD)
- ✅ Estadísticas
- ✅ Buscador de eventos

## 🌐 Responsive Design

El diseño es completamente responsive:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance

- Lazy loading de imágenes
- Code splitting con React.lazy
- Optimización de bundles
- Memo en componentes pesados

## ♿ Accesibilidad

- ARIA labels
- Navegación por teclado
- Focus management
- Contraste de colores WCAG AA

## 🔄 Estado

### Zustand Stores

- **authStore**: Estado de autenticación
- **cartStore**: Carrito de compras
- **uiStore**: Estado de UI (modales, menús)

### TanStack Query

- Caching automático
- Revalidación
- Loading states
- Error handling

## 📦 Build de Producción

```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`.

## 🤝 Contribución

Este es un proyecto de demostración. Si deseas mejorarlo:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

MIT License - Libre para usar en proyectos personales y comerciales.

## 👨‍💻 Autor

Creado como proyecto de demostración para el curso de Prácticas Empresariales.

---

**¡Disfruta comprando tickets! 🎉**
