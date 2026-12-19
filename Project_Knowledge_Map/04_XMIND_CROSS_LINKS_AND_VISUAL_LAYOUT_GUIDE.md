# XMind Cross-Links & Visual Layout Guide — `circle`

## 1. Import & Visual Setup

1. Open XMind.
2. Select `File > Import > Markdown`.
3. Select `03_XMIND_MIND_MAP.md`.
4. Inspect the imported hierarchy.
   - Standard Markdown import places the entire document into one sheet; optionally split each `Sheet 1`–`Sheet 7` section into separate XMind sheets if multi-tab navigation is desired.
5. Choose a vertical layout such as `Org Chart (Down)` or `Tree Chart` (exact layout names depend on your XMind version).
6. Adjust branch styles, colors, and spacing for readability (check your XMind Format panel for available options such as `Organic`, `Tapered Line`, or `Colored Branches`, as option availability varies by XMind version).
7. Fold Level 3–4 (`[EXTENDED]`, `[CONTEXT]`) branches by default and expand individual technology branches during review to prevent horizontal sprawl.

---

## 2. Cross-Links Guide

> **Note:** This table is a manual guide for creating relationship arrows inside XMind; Markdown import does not generate XMind relationship links automatically.

| Source | Label | Target | Relationship |
|---|---|---|---|
| Zod (`signInSchema`, `signUpSchema`) | adapts into | React Hook Form (`useForm`) | `@hookform/resolvers` (`zodResolver`) bridges schema validation into form submission |
| Zod (`zod.infer`) | derives types for | TypeScript (`SignInData`) | Static TypeScript type inference from runtime Zod schemas |
| React Hook Form (`Parameters<typeof handleSubmit>[0]`) | extracts handler type via | TypeScript (`Parameters<T>`, `typeof`) | Compile-time callback signature derivation in `Signup.tsx` |
| React Hook Form (`register`, `errors`) | binds validation state to | HeroUI (`Input`, `Select`) | Spreads `{...register()}` and maps `errors.field?.message` to `isInvalid` and `errorMessage` |
| Regular Expressions | enforces patterns inside | Zod (`.regex()`) | Email, name, gender, and password complexity rules |
| JavaScript `Date` API (`isAtLeast18`) | backs custom rule in | Zod (`.refine()`) | Age-verification predicate for `dateOfBirth` in `signUpSchema` |
| Axios (`axios.post`) | triggers feedback via | HeroUI (`addToast`) | `.then()` and `.catch()` callbacks dispatch success/danger toast notifications |
| React (`useEffect` cleanup) | clears notifications in | HeroUI (`closeAll`) | Unmount cleanup dismisses active toasts on route leave (`Signin`, `Signup`) |
| Axios (`.then()`) | persists token in | Web Storage (`localStorage.setItem`) | Saves `re.data.data.token` after successful sign-in |
| Web Storage (`localStorage.getItem`) | controls access in | React Router DOM (`ProtectedRoutes`, `GuestRoutes`) | Token presence selects `<Outlet />` layout vs `<Navigate>` redirect |
| HeroUI (`Navbar`, `Button`) | invokes navigation via | React Router DOM (`Link`, `useNavigate`) | Declarative `<Link>` routes and imperative `signout` redirect after `localStorage.removeItem` |
| HeroUI (`heroui()`) | registers theme tokens in | Tailwind CSS v4 (`@plugin`, `@source`) | `src/hero.ts` and `src/index.css` integrate HeroUI styles with `@theme --color-primary` |
| Tailwind CSS v4 (`@tailwindcss/vite`) | compiles styles inside | Vite (`vite.config.ts`) | Vite plugin pipeline transforms CSS-first directives and utility classes |
| HeroUI (`@heroui/react`) | animates transitions with | Framer Motion (`14.14.0`) | Peer/runtime animation dependency for HeroUI overlays and toasts |
| TypeScript (`tsconfig.app.json`) | targets runtime for | React (`jsx: "react-jsx"`) & Vite (`vite/client`) | Configures automatic JSX transform and Vite asset type definitions |
| ESLint (`eslint.config.js`) | enforces rules for | TypeScript & React Hooks | Flat config combines `typescript-eslint`, `react-hooks`, and `react-refresh` |
