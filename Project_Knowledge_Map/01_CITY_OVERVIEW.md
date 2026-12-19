# Project City Overview — `circle`

```text
circle (React + TypeScript + Vite SPA)
│
├── Language & Core Standards
│   ├── TypeScript (~6.0.3) & ES2023
│   ├── ES Modules & JSX (react-jsx)
│   ├── Regular Expressions (Validation Patterns)
│   └── JavaScript Date API
│
├── UI Framework (React 19.3.1 + React DOM 19.3.1)
│   ├── Component Model (Function Components, Props, JSX, StrictMode)
│   ├── Hooks (useState, useEffect, Extended Hooks)
│   └── Root Mounting (createRoot)
│
├── Routing & Navigation (React Router DOM 7.18.6)
│   ├── Data Router (createBrowserRouter, RouterProvider)
│   ├── Nested Layouts (LogLayout, GuestLayout, Outlet)
│   ├── Route Guards (ProtectedRoutes, GuestRoutes, Navigate)
│   └── Imperative & Declarative Navigation (useNavigate, Link)
│
├── Form Management & Schema Validation
│   ├── React Hook Form (7.92.0) — useForm, register, handleSubmit, formState
│   ├── Hook Form Resolvers (7.0.9) — zodResolver
│   └── Zod (4.6.7) — Schemas, Refinements, Type Inference
│
├── HTTP & Networking
│   ├── Axios (1.21.1) — POST Auth Requests, Promise Chains
│   └── HTTP / REST / JSON & Token Auth [INFERRED]
│
├── UI System & Styling
│   ├── HeroUI (@heroui/react 2.8.10) — Providers, Toast, Navbar, Inputs, Select, Button
│   ├── Framer Motion (14.14.0) [INSTALLED / PEER]
│   └── Tailwind CSS v4 (4.3.5) + @tailwindcss/vite — @theme, @plugin, @source, Utilities
│
├── Browser & Web Platform
│   ├── Web Storage API (localStorage token persistence)
│   ├── DOM API & HTML5 (index.html, semantic tags, date input)
│   └── Web Security & CORS [CONTEXT]
│
├── Build Tooling & Code Quality
│   ├── Vite (8.3.8) + @vitejs/plugin-react
│   ├── TypeScript Project References (tsconfig.app.json, tsconfig.node.json)
│   └── ESLint 10 Flat Config (typescript-eslint, react-hooks, react-refresh)
│
└── Architectural Areas
    ├── Feature Folders (pages, layouts, components, routes, protectedRoutes, schemas, helpers)
    ├── Schema-Driven Form Pipeline (Zod -> zodResolver -> React Hook Form -> HeroUI -> Axios)
    └── Token-Based Route Protection (localStorage -> ProtectedRoutes / GuestRoutes -> Navigate)
```

## Primary Technology Relationships

- **TypeScript + React + Vite**: Typed JSX compilation (`react-jsx`) bundled via `@vitejs/plugin-react`
- **React Router DOM -> Layouts -> Pages**: `createBrowserRouter` composes route guards (`ProtectedRoutes`, `GuestRoutes`) around layouts (`GuestLayout`, `LogLayout`) and `Outlet` views (`Feeds`, `Profile`, `Signin`, `Signup`)
- **Zod -> `@hookform/resolvers` -> React Hook Form -> HeroUI**: Validation schemas (`signInSchema`, `signUpSchema`) drive `useForm` via `zodResolver`, binding `register`, `isInvalid`, and `errorMessage` to HeroUI `Input` and `Select`
- **React Hook Form -> Axios -> HeroUI Toast -> Web Storage -> Router**: Validated submission triggers `axios.post`, renders feedback via `addToast`, persists `token` in `localStorage`, and redirects via `useNavigate`
- **Tailwind CSS v4 -> HeroUI**: `@plugin './hero.ts'` and `@source` integrate HeroUI theme tokens with `@theme` custom properties (`--color-primary`)
