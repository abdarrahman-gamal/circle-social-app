# Circle Knowledge Map

> **XMind Import Note:** Standard `File > Import > Markdown` in XMind imports the entire Markdown file into a single sheet; to realize the multi-sheet layout below inside XMind, split each `Sheet` section into its own XMind sheet (or import per section).

---

## Sheet 1: Master Overview

### Language & Core
- JavaScript (`ES2023`)
- TypeScript (`~6.0.3`)
- Regular Expressions
- JavaScript `Date` API

### UI & Rendering
- React (`19.3.1`)
- React DOM (`19.3.1`)
- JSX (`react-jsx`)

### Routing & Layouts
- React Router DOM (`7.18.6`)
- Layouts (`GuestLayout`, `LogLayout`)
- Route Guards (`ProtectedRoutes`, `GuestRoutes`)

### Forms & Validation
- React Hook Form (`7.92.0`)
- `@hookform/resolvers` (`7.0.9`)
- Zod (`4.6.7`)

### Networking & Data
- Axios (`1.21.1`)
- HTTP / REST / JSON `[CONTEXT]`
- Token Auth (`localStorage`) `[INFERRED]`

### UI System & Styling
- HeroUI (`@heroui/react@2.8.10`)
- Framer Motion (`14.14.0`) `[INSTALLED]`
- Tailwind CSS v4 (`4.3.5`)
- CSS3 Fundamentals

### Platform & Tooling
- Browser APIs (DOM, Web Storage, HTML5)
- Vite (`8.3.8`) & `@vitejs/plugin-react`
- ESLint (`10.15.0`) Flat Config
- Software Architecture & Patterns

---

## Sheet 2: JavaScript, TypeScript & Regular Expressions

### JavaScript (`ES2023`)
- Bindings & Scope
  - `const` Immutable Binding `[USED]`
    `const navigate = useNavigate()`
  - `let` Mutable Binding `[EXTENDED]`
    `let count = 0`
  - Closures & Lexical Scope `[USED]`
    `function Signin() { const navigate = useNavigate(); function fn() { navigate("/") } }`
- Data Types & Coercion
  - Boolean Coercion (`!!`) `[USED]`
    `isInvalid={!!errors.email?.message}`
  - Ternary Conditional `[USED]`
    `token ? children : <Navigate to="/auth/signin" />`
  - Strict Equality (`===`) `[USED]`
    `data.password === data.rePassword`
- Objects, Arrays & Operators
  - Object Literals `[USED]`
    `addToast({ title: "success", color: "success" })`
  - Object Destructuring `[USED]`
    `const { handleSubmit, register, formState: { errors } } = useForm()`
  - Array Destructuring `[USED]`
    `const [isLoading, setIsLoading] = useState(false)`
  - Spread Syntax `[USED]`
    `<Input {...register("email")} />`
  - Rest Parameters `[EXTENDED]`
    `function collect(a: string, ...rest: string[]) {}`
  - Optional Chaining (`?.`) `[USED]`
    `errors.email?.message`
  - Nullish Coalescing (`??`) `[EXTENDED]`
    `errors.email?.message ?? "Invalid"`
  - Logical Negation (`!`) `[USED]`
    `if (!dateOfBirth) return false`
- Functions & ES Modules
  - Function Declarations `[USED]`
    `export function isAtLeast18(dateOfBirth: string) {}`
  - Arrow Functions `[USED]`
    `(date) => isAtLeast18(date)`
  - Default Export / Import `[USED]`
    `import axios from "axios"`
  - Named Export / Import `[USED]`
    `import { useForm } from "react-hook-form"`
  - Namespace Import (`import * as`) `[USED]`
    `import * as zod from "zod"`
  - Side-Effect Import `[USED]`
    `import "./index.css"`
  - Dynamic Import (`import()`) `[EXTENDED]`
    `lazy(() => import("../pages/Feeds"))`
- Asynchronous JavaScript
  - Promises (`.then()`, `.catch()`, `.finally()`) `[USED]`
    `axios.post(url, data).then(ok).catch(err).finally(done)`
  - `async` / `await` & `try` / `catch` `[EXTENDED]`
    `try { await axios.post(url, data) } catch (e) {}`
  - Promise Combinators (`Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any`) `[EXTENDED]`
    `await Promise.all([a(), b()])`
  - Event Loop & Microtask Queue `[CONTEXT]`
- JavaScript `Date` API
  - `new Date(dateString)` `[USED]`
    `const birthDate: Date = new Date(dateOfBirth)`
  - `new Date(year, monthIndex, day)` `[USED]`
    `new Date(birthDate.getFullYear() + 18, birthDate.getMonth(), birthDate.getDate())`
  - Getters (`.getFullYear()`, `.getMonth()`, `.getDate()`) `[USED]`
    `birthDate.getMonth()`
  - Date Comparison (`>=`) `[USED]`
    `new Date() >= eighteenthBirthday`
  - Invalid Date Guard (`Number.isNaN(d.getTime())`) `[RELATED]`
    `if (Number.isNaN(birthDate.getTime())) return false`
  - `.toISOString()`, `Date.now()`, `Intl.DateTimeFormat` `[EXTENDED]`
    `new Date().toISOString()`

### TypeScript (`~6.0.3`)
- Basic Annotations & Operators
  - Explicit Type Annotations `[USED]`
    `const birthDate: Date = new Date(dateOfBirth)`
  - Non-Null Assertion (`!`) `[USED]`
    `document.getElementById("root")!`
  - Type Inference `[USED]`
    `const [isLoading, setIsLoading] = useState(false)`
  - `type` Aliases `[USED]`
    `type protectedRoutesProps = { children: ReactNode }`
  - `interface` Declarations `[EXTENDED]`
    `interface User { id: string; email: string }`
  - Type-Only Imports (`import type`) `[USED]`
    `import type { ReactNode } from "react"`
- Type Transformations & Utilities
  - `typeof` Type Operator `[USED]`
    `typeof handleSubmit`
  - Indexed Access Types (`T[K]`) `[USED]`
    `Parameters<typeof handleSubmit>[0]`
  - `Parameters<T>` `[USED]`
    `type SignupFunction = Parameters<typeof handleSubmit>[0]`
  - `ReturnType<T>`, `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`, `Awaited<T>` `[EXTENDED]`
    `type Credentials = Pick<SignUpData, "email" | "password">`
  - Generics (`<T>`) & Constraints (`extends`) `[RELATED]`
    `useState<boolean>(false)`
  - Unions, Discriminated Unions & `never` `[EXTENDED]`
    `type State = { ok: true } | { ok: false; error: string }`
  - Type Narrowing (`typeof`, `instanceof`, `in`, predicates) `[EXTENDED]`
    `if (axios.isAxiosError(err)) { err.response }`
  - `satisfies` & `as const` `[EXTENDED]`
    `const ROLES = ["user", "admin"] as const`
- Compiler Options (`tsconfig.*.json`)
  - `moduleResolution: "bundler"` `[USED]`
  - `verbatimModuleSyntax: true` `[USED]`
  - `erasableSyntaxOnly: true` `[USED]`
  - `noUnusedLocals` & `noUnusedParameters` `[USED]`
  - Project References (`tsconfig.app.json`, `tsconfig.node.json`) `[USED]`

### Regular Expressions
- Project Validation Patterns
  - Email Pattern `[USED]`
    `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - Alphabetic Name Pattern `[USED]`
    `/^[a-zA-Z\s]+$/`
  - Gender Pattern (`i` Flag) `[USED]`
    `/^(male|female)$/i`
  - Password Complexity Pattern `[USED]`
    `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/`
- Regex Grammar
  - Anchors (`^`, `$`, `\b`) `[USED]`
    `/^abc$/`
  - Character Classes (`[a-z]`, `[^...]`) `[USED]`
    `/[^\s@]/`
  - Shorthands (`\s`, `\d`, `\w`, `.`) `[USED]`
    `/\d+/`
  - Quantifiers (`+`, `*`, `?`, `{n,m}`) `[USED]`
    `/[a-z]{3,50}/`
  - Groups (`(...)`, `(?:...)`, `(?<name>...)`) & Alternation (`|`) `[USED]` / `[EXTENDED]`
    `/(male|female)/`
  - Lookaheads (`(?=...)`, `(?!...)`) & Lookbehinds (`(?<=...)`, `(?<!...)`) `[USED]` / `[EXTENDED]`
    `/(?=.*[A-Z])/`
  - Flags (`i`, `g`, `m`, `s`, `u`, `v`) `[USED]` / `[EXTENDED]`
  - Character Escaping (`\.`, `\/`, `\$`) `[USED]`
  - Methods (`.test()`, `.exec()`, `.match()`, `.replace()`) `[EXTENDED]`
    `/^[a-zA-Z\s]+$/.test(name)`

---

## Sheet 3: React 19 & Browser Platform

### React (`19.3.1`) & React DOM (`19.3.1`)
- Mounting & Root API
  - `createRoot(container)` (`react-dom/client`) `[USED]`
    `createRoot(document.getElementById("root")!).render(<App />)`
  - `<StrictMode>` `[USED]`
    `<StrictMode><App /></StrictMode>`
  - `root.unmount()`, `hydrateRoot()`, `createPortal()` `[EXTENDED]`
- Component Model & JSX
  - Function Components `[USED]`
    `export default function Feeds() { return <div>Feeds</div> }`
  - JSX Automatic Runtime (`react-jsx`) `[USED]`
  - Fragments (`<>...</>` / `<Fragment>`) `[USED]`
    `<><Nav /><Outlet /></>`
  - Props & `children: ReactNode` `[USED]`
    `type Props = { children: ReactNode }`
  - Conditional Rendering `[USED]`
    `token ? children : <Navigate to="/auth/signin" />`
  - Lists & `key` Reconciliation `[EXTENDED]`
    `items.map((x) => <Row key={x.id} />)`
  - Synthetic Events (`onSubmit`, `onChange`) `[USED]`
    `<form onSubmit={handleSubmit(handelSighnIn)} />`
- React Hooks
  - `useState` `[USED]`
    - State Declaration
      `const [isLoading, setIsLoading] = useState(false)`
    - State Setter & Functional Update
      `setIsLoading(true)`
    - Lazy Initializer `[EXTENDED]`
      `useState(() => localStorage.getItem("token"))`
  - `useEffect` `[USED]`
    - Effect Callback & Empty Dependencies
      `useEffect(() => { return () => closeAll() }, [])`
    - Dependency Tracking `[RELATED]`
      `useEffect(() => { load(id) }, [id])`
    - Cleanup & StrictMode Cycle (`setup -> cleanup -> setup`) `[USED]` / `[CONTEXT]`
      `return () => closeAll()`
  - Core Extended Hooks `[EXTENDED]`
    - `useRef`
      `const ref = useRef<HTMLInputElement>(null)`
    - `useContext` & `createContext`
      `const ctx = useContext(AuthContext)`
    - `useReducer`
      `const [state, dispatch] = useReducer(reducer, init)`
    - `useMemo` & `useCallback`
      `const memo = useMemo(() => compute(a), [a])`
    - `useId`, `useLayoutEffect`, `useTransition`, `useDeferredValue`
  - React 19 Features `[EXTENDED]`
    - `ref` as Standard Prop (no `forwardRef`)
    - `<Context value={v}>` Provider Syntax
    - `use(promiseOrContext)`
      `const user = use(userPromise)`
    - `useActionState`, `useFormStatus`, `useOptimistic`
      `const [state, action, pending] = useActionState(fn, init)`
    - `<Activity>` & `useEffectEvent`
- Performance & Resilience `[EXTENDED]`
  - `lazy()` & `<Suspense>`
    `<Suspense fallback={<Spinner />}><Feeds /></Suspense>`
  - Error Boundaries

### Browser APIs & Web Platform
- Web Storage API
  - `localStorage.setItem(k, v)` `[USED]`
    `localStorage.setItem("token", re.data.data.token)`
  - `localStorage.getItem(k)` `[USED]`
    `localStorage.getItem("token")`
  - `localStorage.removeItem(k)` `[USED]`
    `localStorage.removeItem("token")`
  - `sessionStorage`, `localStorage.clear()`, `StorageEvent` `[EXTENDED]`
  - XSS Exposure vs `HttpOnly` Cookies `[CONTEXT]`
- DOM & HTML5
  - `document.getElementById("root")` `[USED]`
  - HTML5 Document (`<!doctype html>`, `<meta name="viewport">`, `<script type="module">`) `[USED]`
  - Semantic Elements (`<section>`, `<form>`, `<input type="date">`, `aria-current="page"`) `[USED]`
  - History API (`pushState`, `popstate`) `[CONTEXT]`
  - Fetch API (`fetch`, `Request`, `Response`) `[EXTENDED]`

---

## Sheet 4: Routing & Project Architecture

### React Router DOM (`7.18.6`)
- Router Initialization
  - `createBrowserRouter(routes)` `[USED]`
    `export const router = createBrowserRouter([...])`
  - `<RouterProvider router={router} />` `[USED]`
    `<RouterProvider router={router} />`
  - `createHashRouter`, `createMemoryRouter`, `<BrowserRouter>` `[EXTENDED]`
- Route Object Definitions
  - `path` (Absolute & Relative) `[USED]`
    `{ path: "signin", element: <Signin /> }`
  - `index: true` `[USED]`
    `{ index: true, element: <Feeds /> }`
  - `element` vs `Component` `[USED]` / `[EXTENDED]`
    `{ path: "profile", Component: Profile }`
  - Nested `children` `[USED]`
  - Dynamic (`:id`), Optional (`:lang?`), Splat (`*`) `[EXTENDED]`
    `{ path: "/posts/:id", element: <Post /> }`
  - Data APIs (`loader`, `action`, `ErrorBoundary`, `lazy`, `useLoaderData`, `useNavigation`) `[EXTENDED]`
- Navigation Components & Hooks
  - `<Outlet />` `[USED]`
    `<><Nav /><Outlet /></>`
  - `<Link to="..." />` `[USED]`
    `<Link to="/profile">Profile</Link>`
  - `<Navigate to="..." replace? />` `[USED]`
    `<Navigate to="/auth/signin" />`
  - `<NavLink>` (`isActive`) `[RELATED]`
  - `useNavigate()` `[USED]`
    `const navigate = useNavigate(); navigate("/")`
  - `useParams`, `useSearchParams`, `useLocation`, `useOutletContext` `[EXTENDED]`

### Software Architecture & Patterns
- Folder Structure (`routes/`, `protectedRoutes/`, `layouts/`, `pages/`, `components/`, `schemas/`, `helpers/`) `[USED]`
- Layout Wrapper Pattern (`GuestLayout`, `LogLayout` + `<Outlet />`) `[USED]`
- Route Guard Pattern (`ProtectedRoutes`, `GuestRoutes`) `[USED]`
- Schema-First Form Pipeline (`Zod` -> `zodResolver` -> `useForm` -> `HeroUI` -> `Axios`) `[USED]`
- Separation of Concerns & SRP `[USED]` / `[CONTEXT]`
- Service Layer & Reactive Auth Context Improvements `[EXTENDED]`
- SPA History Fallback (`index.html` rewrite) `[CONTEXT]`

---

## Sheet 5: Forms & Validation (React Hook Form + Zod)

### React Hook Form (`7.92.0`)
- `useForm(config?)` `[USED]`
  - `defaultValues` `[USED]`
    `defaultValues: { name: "Ammar", email: "ammar2026@gmail.com" }`
  - `resolver` `[USED]`
    `resolver: zodResolver(signUpSchema)`
  - Validation Modes (`mode`, `reValidateMode`, `criteriaMode`, `shouldFocusError`) `[EXTENDED]`
- Registration & Submission
  - `register(name, options?)` `[USED]`
    `<Input {...register("email")} />`
  - Native Rules (`required`, `minLength`, `maxLength`, `pattern`, `validate`) `[RELATED]`
  - `handleSubmit(onValid, onInvalid?)` `[USED]`
    `<form onSubmit={handleSubmit(handelSighnIn)}>`
  - `SubmitHandler<T>` & `SubmitErrorHandler<T>` `[RELATED]`
- `formState`
  - `errors` (`errors.field?.message`) `[USED]`
    `errorMessage={errors.email?.message}`
  - `isDirty`, `touchedFields`, `isSubmitting`, `isValid`, `submitCount` `[EXTENDED]`
- Controlled & Imperative APIs
  - `Controller` & `useController` `[RELATED]`
    `<Controller name="gender" control={control} render={({ field }) => <Select {...field} />} />`
  - `watch`, `setValue`, `getValues`, `reset`, `trigger`, `setError`, `clearErrors`, `setFocus` `[EXTENDED]`
  - `FormProvider`, `useFormContext`, `useWatch`, `useFieldArray` `[EXTENDED]`

### `@hookform/resolvers` (`7.0.9`)
- `zodResolver(schema, schemaOpts?, resolverOpts?)` `[USED]`
  `resolver: zodResolver(signInSchema)`
- Zod v3 & Zod v4 Compatibility `[CONTEXT]`
- Options (`mode: "sync" | "async"`, `raw: true`) `[EXTENDED]`
- Sibling Resolvers (`yup`, `joi`, `valibot`, `standard-schema`) `[EXTENDED]`

### Zod (`4.6.7`)
- Schema Creation
  - `import * as zod from "zod"` `[USED]`
  - `zod.object(shape)` `[USED]`
    `zod.object({ email: zod.string(), password: zod.string() })`
  - `zod.string()` Checks `[USED]`
    - `.nonempty(msg)` `[USED]`
    - `.min(n, msg)` `[USED]`
    - `.max(n, msg)` `[USED]`
    - `.regex(re, msg)` `[USED]`
  - String Transforms (`.trim()`, `.toLowerCase()`, `.startsWith()`, `.includes()`) `[EXTENDED]`
  - Zod v4 Top-Level Formats (`z.email()`, `z.url()`, `z.uuid()`, `z.iso.date()`) `[EXTENDED]`
    `zod.email("Please enter a valid email address")`
    - Note: `z.string().email()` deprecated in Zod v4 `[CONTEXT]`
  - Other Types (`number`, `boolean`, `date`, `enum`, `array`, `union`, `discriminatedUnion`, `coerce`) `[EXTENDED]`
  - Modifiers (`.optional()`, `.nullable()`, `.default()`) & Object Helpers (`.pick()`, `.omit()`, `.partial()`) `[EXTENDED]`
- Refinements, Parsing & Types
  - Field & Object `.refine(fn, opts)` `[USED]`
    `.refine((d) => d.password === d.rePassword, { message: "Passwords do not match", path: ["rePassword"] })`
  - `.superRefine()`, `.check()`, `.transform()`, `.pipe()` `[EXTENDED]`
  - `.parse()`, `.safeParse()`, `.parseAsync()`, `.safeParseAsync()` `[EXTENDED]`
    `const res = signInSchema.safeParse(data)`
  - Zod v4 Errors (`treeifyError`, `prettifyError`, `flattenError`) & JSON Schema (`toJSONSchema`, `fromJSONSchema`) `[EXTENDED]`
  - Type Inference (`zod.infer<typeof schema>`, `zod.input`, `zod.output`) `[USED]` / `[EXTENDED]`
    `type SignInData = zod.infer<typeof signInSchema>`

---

## Sheet 6: HTTP, Axios & Auth

### Axios (`1.21.1`)
- Request Methods
  - `axios.post(url, data, config?)` `[USED]`
    `axios.post("https://route-posts.routemisr.com/users/signin", data)`
  - `axios.get`, `axios.put`, `axios.patch`, `axios.delete`, `axios.request` `[EXTENDED]`
- Instances & Config
  - `axios.create({ baseURL, timeout, headers })` `[EXTENDED]`
    `const api = axios.create({ baseURL: "https://route-posts.routemisr.com" })`
  - `AxiosRequestConfig` (`params`, `withCredentials`, `signal`, `responseType`, `onUploadProgress`) `[EXTENDED]`
- Response & Error Handling
  - Promise Resolution (`.then(re => re.data)`) `[USED]`
    `re.data.message; re.data.data.token`
  - `AxiosResponse` (`data`, `status`, `statusText`, `headers`) `[EXTENDED]`
  - Promise Rejection (`.catch(re => re.response.data.message)`) `[USED]`
  - `.finally(() => setIsLoading(false))` `[USED]`
  - `axios.isAxiosError(err)` & Optional Guard `[RELATED]`
    `axios.isAxiosError(err) ? err.response?.data?.message : "Network error"`
- Interceptors & Cancellation
  - `interceptors.request.use` / `interceptors.response.use` `[EXTENDED]`
    `api.interceptors.request.use((cfg) => { cfg.headers.Authorization = ...; return cfg })`
  - `AbortController` (`{ signal }`) `[EXTENDED]`
    `axios.get("/posts", { signal: controller.signal })`

### HTTP / REST & Auth Fundamentals `[CONTEXT]`
- HTTP Methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`)
- Status Codes (`2xx`, `400`, `401`, `403`, `404`, `409`, `422`, `5xx`)
- Headers (`Content-Type: application/json`, `Authorization: Bearer <token>`)
- Token-Based Client Auth (`localStorage` token lifecycle) `[INFERRED]`
- CORS & Preflight Requests

---

## Sheet 7: UI, Styling & Tooling

### HeroUI (`@heroui/react@2.8.10`) & Framer Motion (`14.14.0`)
- Setup & Providers
  - `heroui()` Tailwind Plugin (`src/hero.ts`) `[USED]`
    `import { heroui } from "@heroui/react"; export default heroui()`
  - `<HeroUIProvider>` `[USED]`
    `<HeroUIProvider><ToastProvider /><RouterProvider router={router} /></HeroUIProvider>`
  - `<ToastProvider placement="top-center" />` `[USED]`
  - `addToast({ title, description, color })` & `closeAll()` `[USED]`
  - `useToast()`, `closeToast()`, `getToastQueue()` `[EXTENDED]`
- Used Components
  - `Navbar`, `NavbarBrand`, `NavbarContent`, `NavbarItem` `[USED]`
  - `Input` (`label`, `placeholder`, `type`, `isRequired`, `isInvalid`, `errorMessage`, `validationBehavior="aria"`, `variant="bordered"`, `labelPlacement="outside-top"`, `classNames`) `[USED]`
  - `Select`, `SelectItem` (`key`, `classNames={{ label, trigger, value }}`) `[USED]`
  - `Button` (`isLoading`, `type="submit"`, `variant="flat"`, `color="danger"`, `onPress`) `[USED]`
- Architecture & Extended Catalog
  - React Aria `onPress` Accessibility & `validationBehavior` `[CONTEXT]`
  - Slot Styling via `classNames` (`tailwind-variants`) `[USED]`
  - Extended Components (`Form`, `Card`, `Modal`, `Drawer`, `Dropdown`, `Avatar`, `Tabs`, `Table`, `Skeleton`, `DatePicker`) `[EXTENDED]`
  - Framer Motion (`motion`, `AnimatePresence`, `variants`, `transition`) `[INSTALLED]` / `[EXTENDED]`

### Tailwind CSS v4 (`4.3.5`) & CSS3
- CSS-First Directives (`src/index.css`)
  - `@import "tailwindcss"` `[USED]`
  - `@plugin './hero.ts'` `[USED]`
  - `@source '../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}'` `[USED]`
  - `@custom-variant dark (&:is(.dark *))` `[USED]`
  - `@theme { --color-primary: #3971FF }` `[USED]`
  - `@utility`, `@variant`, `@layer`, `@reference` `[EXTENDED]`
- Utility System
  - Grid & Flex (`grid-cols-2`, `flex`, `flex-col`, `flex-wrap`, `items-center`, `justify-center`) `[USED]`
  - Positioning (`relative`, `absolute`, `inset-0`, `z-2`, `-translate-x-1/2`) `[USED]`
  - Sizing & Spacing (`min-h-dvh`, `max-w-120`, `w-[110%]`, `gap-6`, `px-4`, `py-3.5`) `[USED]`
  - Typography & Colors (`text-[32px]`, `font-semibold`, `bg-primary`, `text-primary`, `opacity-30`) `[USED]`
  - Borders & Overflow (`rounded-lg`, `rounded-tr-[80px]`, `rounded-bl-[80px]`, `overflow-hidden`) `[USED]`
  - Responsive (`sm:flex`) & Interactive Variants (`hover:`, `focus:`, `dark:`) `[USED]` / `[EXTENDED]`
- CSS3 Fundamentals
  - CSS Custom Properties (`--color-primary`), Grid/Flexbox, Stacking Context, `dvh`, `@layer` `[CONTEXT]`

### Build Tooling & Linting
- Vite (`8.3.8`) & `@vitejs/plugin-react` (`6.1.2`)
  - `defineConfig({ plugins: [react(), tailwindcss()] })` `[USED]`
  - Scripts (`vite`, `tsc -b && vite build`, `eslint .`, `vite preview`) `[USED]`
  - Asset Imports & `vite/client` Types `[USED]`
  - `import.meta.env.VITE_*`, `resolve.alias`, `server.proxy` `[EXTENDED]`
- ESLint (`10.15.0`) Flat Config (`eslint.config.js`)
  - `defineConfig`, `globalIgnores(["dist"])`, `globals.browser` `[USED]`
  - Presets (`@eslint/js`, `typescript-eslint`, `react-hooks`, `react-refresh`) `[USED]`
  - Type-Aware Rules (`recommendedTypeChecked`, `strictTypeChecked`) `[EXTENDED]`
