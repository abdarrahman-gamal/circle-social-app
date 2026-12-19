# Detailed Technical Knowledge Map — `circle`

**Status Legend:** `[USED]` Verified in codebase | `[RELATED]` Closely tied to used APIs | `[CONTEXT]` Essential background | `[EXTENDED]` Broader official technology surface | `[INFERRED]` Derived from code patterns

**Installed Stack Snapshot:** `react@19.3.1`, `react-dom@19.3.1`, `react-router-dom@7.18.6`, `react-hook-form@7.92.0`, `@hookform/resolvers@7.0.9`, `zod@4.6.7`, `axios@1.21.1`, `@heroui/react@2.8.10`, `framer-motion@14.14.0`, `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `typescript@6.0.3`, `vite@8.3.8`, `eslint@10.15.0`

---

## 1. JavaScript & ECMAScript (`ES2023`)

### 1.1 Variables & Bindings

- **Immutable Binding (`const`)** `[USED]`
  ```ts
  const navigate = useNavigate()
  ```
- **Mutable Binding (`let`)** `[EXTENDED]`
  ```ts
  let retryCount = 0
  ```
- **Block Scope** `[CONTEXT]`
  ```ts
  { const token = localStorage.getItem("token") }
  ```
- **Lexical Scope & Closures** `[USED]`
  ```ts
  function Signin() {
    const navigate = useNavigate()
    function handelSighnIn(data: SignInData) { navigate("/") }
  }
  ```

### 1.2 Data Types & Primitives

- **Primitive Types (`string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`)** `[CONTEXT]`
  ```ts
  const isLoading = false
  ```
- **Boolean Coercion (`!!` Double Negation)** `[USED]`
  ```ts
  isInvalid={!!errors.email?.message}
  ```
- **Truthy & Falsy Evaluation (Ternary Conditional)** `[USED]`
  ```ts
  return localStorage.getItem("token") ? children : <Navigate to={"/auth/signin"} />
  ```
- **Strict Equality (`===` / `!==`)** `[USED]`
  ```ts
  data.password === data.rePassword
  ```

### 1.3 Objects, Arrays & Operators

- **Object Literals & Shorthand** `[USED]`
  ```ts
  addToast({ title: "success", description: re.data.message, color: "success" })
  ```
- **Array Literals** `[USED]`
  ```ts
  path: ["rePassword"]
  ```
- **Object Destructuring & Nested Destructuring** `[USED]`
  ```ts
  const { handleSubmit, register, formState: { errors } } = useForm()
  ```
- **Array Destructuring** `[USED]`
  ```ts
  const [isLoading, setIsLoading] = useState(false)
  ```
- **Spread Syntax (Object & JSX Props Spreading)** `[USED]`
  ```tsx
  <Input {...register("email")} />
  ```
- **Rest Parameters** `[EXTENDED]`
  ```ts
  function collect(first: string, ...rest: string[]) { return rest }
  ```
- **Optional Chaining (`?.`)** `[USED]`
  ```ts
  errors.email?.message
  ```
- **Nullish Coalescing (`??`)** `[EXTENDED]`
  ```ts
  const msg = errors.email?.message ?? "Invalid email"
  ```
- **Logical Operators (`&&`, `||`, `!`)** `[USED]`
  ```ts
  if (!dateOfBirth) return false
  ```

### 1.4 Functions & ES Modules

- **Function Declarations** `[USED]`
  ```ts
  export function isAtLeast18(dateOfBirth: string) { return true }
  ```
- **Arrow Functions & Implicit Return** `[USED]`
  ```ts
  .refine((date) => isAtLeast18(date), { message: "You must be at least 18 years old" })
  ```
- **Callback Functions** `[USED]`
  ```ts
  useEffect(() => { return () => closeAll() }, [])
  ```
- **Default Export** `[USED]`
  ```ts
  export default function App() {}
  ```
- **Named Export** `[USED]`
  ```ts
  export const signInSchema = zod.object({})
  ```
- **Named Import** `[USED]`
  ```ts
  import { useForm } from "react-hook-form"
  ```
- **Default Import** `[USED]`
  ```ts
  import axios from "axios"
  ```
- **Namespace Import (`import * as`)** `[USED]`
  ```ts
  import * as zod from "zod"
  ```
- **Side-Effect Import** `[USED]`
  ```ts
  import "./index.css"
  ```
- **Dynamic Import (`import()`)** `[EXTENDED]`
  ```ts
  const Feeds = lazy(() => import("../pages/Feeds"))
  ```

### 1.5 Asynchronous JavaScript

- **Promises & Chaining (`.then()`, `.catch()`, `.finally()`)** `[USED]`
  ```ts
  axios.post(url, data).then(onOk).catch(onErr).finally(onDone)
  ```
- **Promise States (`pending`, `fulfilled`, `rejected`)** `[CONTEXT]`
- **Promise Combinators (`Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any`)** `[EXTENDED]`
  ```ts
  await Promise.all([fetchProfile(), fetchFeeds()])
  ```
- **`async` / `await` & `try` / `catch` / `finally`** `[EXTENDED]`
  ```ts
  try { await axios.post(url, data) } catch (err) {} finally { setIsLoading(false) }
  ```
- **Event Loop, Call Stack & Microtask Queue** `[CONTEXT]`

### 1.6 JavaScript `Date` API

- **Date Constructor (`new Date()`)** `[USED]`
  ```ts
  const birthDate: Date = new Date(dateOfBirth)
  ```
- **Date Constructor Overload (Year, MonthIndex, Day)** `[USED]`
  ```ts
  new Date(birthDate.getFullYear() + 18, birthDate.getMonth(), birthDate.getDate())
  ```
- **Getter Methods (`.getFullYear()`, `.getMonth()`, `.getDate()`)** `[USED]`
  ```ts
  birthDate.getMonth() // 0-indexed (0 = January)
  ```
- **Relational Comparison (`>=`)** `[USED]`
  ```ts
  new Date() >= eighteenthBirthday
  ```
- **Invalid Date Check (`Number.isNaN(date.getTime())`)** `[RELATED]`
  ```ts
  if (Number.isNaN(birthDate.getTime())) return false
  ```
- **ISO & Timestamp Methods (`.toISOString()`, `.getTime()`, `Date.now()`, `Date.parse()`)** `[EXTENDED]`
  ```ts
  new Date().toISOString()
  ```
- **`Intl.DateTimeFormat`** `[EXTENDED]`
  ```ts
  new Intl.DateTimeFormat("en-US").format(birthDate)
  ```

---

## 2. TypeScript (`~6.0.3`)

### 2.1 Type Annotations & Primitives

- **Parameter & Variable Type Annotations** `[USED]`
  ```ts
  const birthDate: Date = new Date(dateOfBirth)
  ```
- **Non-Null Assertion Operator (`!`)** `[USED]`
  ```ts
  document.getElementById("root")!
  ```
- **Type Inference** `[USED]`
  ```ts
  const [isLoading, setIsLoading] = useState(false) // boolean
  ```
- **`type` Aliases** `[USED]`
  ```ts
  type protectedRoutesProps = { children: ReactNode }
  ```
- **`interface` Declarations** `[EXTENDED]`
  ```ts
  interface User { id: string; email: string }
  ```
- **Type-Only Imports (`import type`)** `[USED]`
  ```ts
  import type { ReactNode } from "react"
  ```

### 2.2 Type Operators & Utility Types

- **`typeof` Type Operator** `[USED]`
  ```ts
  type SignupFunction = Parameters<typeof handleSubmit>[0]
  ```
- **Indexed Access Types (`T[K]`)** `[USED]`
  ```ts
  Parameters<typeof handleSubmit>[0]
  ```
- **`Parameters<T>` Utility Type** `[USED]`
  ```ts
  type Handler = Parameters<typeof handleSubmit>[0]
  ```
- **`ReturnType<T>` Utility Type** `[EXTENDED]`
  ```ts
  type RouterType = ReturnType<typeof createBrowserRouter>
  ```
- **Common Utility Types (`Partial<T>`, `Required<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`, `Readonly<T>`, `Awaited<T>`)** `[EXTENDED]`
  ```ts
  type Credentials = Pick<SignUpData, "email" | "password">
  ```
- **Generics (`<T>`) & Generic Constraints (`extends`)** `[RELATED]`
  ```ts
  useState<boolean>(false)
  ```
- **Union & Intersection Types (`|`, `&`)** `[EXTENDED]`
  ```ts
  type AuthState = "authenticated" | "guest"
  ```
- **Discriminated Unions & Exhaustiveness (`never`)** `[EXTENDED]`
  ```ts
  type Result<T> = { ok: true; data: T } | { ok: false; error: string }
  ```
- **Type Guards & Type Narrowing (`typeof`, `instanceof`, `in`, `is`)** `[EXTENDED]`
  ```ts
  if (axios.isAxiosError(err)) { err.response?.data }
  ```
- **`satisfies` Operator & `as const`** `[EXTENDED]`
  ```ts
  const ROLES = ["user", "admin"] as const
  ```

### 2.3 TypeScript Compiler & Module Semantics

- **Bundler Module Resolution (`moduleResolution: "bundler"`)** `[USED]`
- **`verbatimModuleSyntax: true` (Strict `import type` Enforcement)** `[USED]`
- **`erasableSyntaxOnly: true` (No `enum` / Parameter Properties)** `[USED]`
- **Strict Dead-Code Checks (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`)** `[USED]`
- **Project References (`tsconfig.json` -> `tsconfig.app.json` + `tsconfig.node.json`)** `[USED]`

---

## 3. Regular Expressions

### 3.1 Literals & Project Patterns

- **Email Pattern** `[USED]`
  ```ts
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  ```
- **Alphabetic Name Pattern** `[USED]`
  ```ts
  /^[a-zA-Z\s]+$/
  ```
- **Case-Insensitive Enum Pattern** `[USED]`
  ```ts
  /^(male|female)$/i
  ```
- **Password Complexity Pattern (Lookaheads + Character Class)** `[USED]`
  ```ts
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
  ```

### 3.2 Regex Syntax & Building Blocks

- **Anchors (`^` Start, `$` End, `\b` Word Boundary)** `[USED]`
  ```ts
  /^abc$/
  ```
- **Character Classes & Negated Classes (`[a-z]`, `[^...]`)** `[USED]`
  ```ts
  /[^\s@]/
  ```
- **Shorthand Character Classes (`\s`, `\d`, `\w`, `\S`, `\D`, `\W`, `.`)** `[USED]`
  ```ts
  /\d+/
  ```
- **Quantifiers (`+`, `*`, `?`, `{n}`, `{n,}`, `{n,m}`, Lazy `*?`)** `[USED]`
  ```ts
  /[a-z]{3,50}/
  ```
- **Capturing Groups `(...)` & Alternation `|`** `[USED]`
  ```ts
  /(male|female)/
  ```
- **Non-Capturing Groups `(?:...)` & Named Groups `(?<name>...)`** `[EXTENDED]`
  ```ts
  /(?:https?:\/\/)(?<host>[^/]+)/
  ```
- **Positive Lookahead `(?=...)`** `[USED]`
  ```ts
  /(?=.*[A-Z])/
  ```
- **Negative Lookahead `(?!...)` & Lookbehinds `(?<=...)`, `(?<!...)`** `[EXTENDED]`
  ```ts
  /(?!.*[()])/
  ```
- **Flags (`i`, `g`, `m`, `s`, `u`, `v`)** `[USED]` / `[EXTENDED]`
  ```ts
  /pattern/iu
  ```
- **Escaping Special Metacharacters (`\.`, `\/`, `\$`)** `[USED]`
  ```ts
  /\./
  ```
- **`RegExp` & `String` Methods (`.test()`, `.exec()`, `.match()`, `.matchAll()`, `.replace()`, `.split()`)** `[EXTENDED]`
  ```ts
  /^[a-zA-Z\s]+$/.test("Ammar")
  ```

---

## 4. React (`19.3.1`) & React DOM (`19.3.1`)

### 4.1 Entry Point & Root API

- **`createRoot(container)` (`react-dom/client`)** `[USED]`
  ```tsx
  createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
  ```
- **`StrictMode` (`react`)** `[USED]`
  ```tsx
  <StrictMode><App /></StrictMode>
  ```
- **Root Methods (`root.render()`, `root.unmount()`)** `[USED]` / `[EXTENDED]`
- **`hydrateRoot()` (`react-dom/client` SSR Hydration)** `[EXTENDED]`
- **`createPortal(children, domNode)` (`react-dom`)** `[EXTENDED]`

### 4.2 Components, JSX & Rendering

- **Function Components** `[USED]`
  ```tsx
  export default function Feeds() { return <div>Feeds</div> }
  ```
- **JSX Automatic Runtime (`jsx: "react-jsx"`)** `[USED]`
- **JSX Fragments (`<>...</>` / `<Fragment>`)** `[USED]`
  ```tsx
  <><Nav /><Outlet /></>
  ```
- **Props & `children` Prop (`ReactNode`)** `[USED]`
  ```tsx
  type Props = { children: ReactNode }
  export default function ProtectedRoutes({ children }: Props) { return children }
  ```
- **Conditional Rendering (Ternary / Logical `&&`)** `[USED]`
  ```tsx
  localStorage.getItem("token") ? children : <Navigate to="/auth/signin" />
  ```
- **List Rendering & `key` Reconciliation** `[EXTENDED]`
  ```tsx
  items.map((item) => <Item key={item.id} {...item} />)
  ```
- **Synthetic Events & Event Handlers (`onSubmit`, `onChange`, `onClick`)** `[USED]`
  ```tsx
  <form onSubmit={handleSubmit(handelSighnIn)} />
  ```

### 4.3 React Hooks

- **`useState`** `[USED]`
  - **Declaration & Tuple `[state, setState]`**
    ```tsx
    const [isLoading, setIsLoading] = useState(false)
    ```
  - **State Update & Functional Updater** `[USED]` / `[EXTENDED]`
    ```tsx
    setIsLoading(true)
    setCount((prev) => prev + 1)
    ```
  - **Lazy Initializer** `[EXTENDED]`
    ```tsx
    useState(() => localStorage.getItem("token"))
    ```
- **`useEffect`** `[USED]`
  - **Effect Callback & Empty Dependency Array (Mount / Unmount)** `[USED]`
    ```tsx
    useEffect(() => { return () => closeAll() }, [])
    ```
  - **Dependency Tracking** `[RELATED]`
    ```tsx
    useEffect(() => { fetchUser(id) }, [id])
    ```
  - **Cleanup Function (`setup -> cleanup -> setup` under `StrictMode`)** `[USED]` / `[CONTEXT]`
    ```tsx
    return () => closeAll()
    ```
- **Additional Core Hooks** `[EXTENDED]`
  - **`useRef`** (Mutable Ref / DOM Ref)
    ```tsx
    const inputRef = useRef<HTMLInputElement>(null)
    ```
  - **`useContext` & `createContext`**
    ```tsx
    const AuthContext = createContext<AuthValue | null>(null)
    ```
  - **`useReducer`**
    ```tsx
    const [state, dispatch] = useReducer(reducer, initialState)
    ```
  - **`useMemo` & `useCallback`**
    ```tsx
    const fullName = useMemo(() => `${first} ${last}`, [first, last])
    ```
  - **`useId`, `useLayoutEffect`, `useImperativeHandle`, `useTransition`, `useDeferredValue`**
    ```tsx
    const id = useId()
    ```
- **React 19 Specific Features (`19.x`)** `[EXTENDED]`
  - **`ref` as a Standard Prop (No `forwardRef` Required)**
    ```tsx
    function CustomInput({ ref }: { ref?: React.Ref<HTMLInputElement> }) { return <input ref={ref} /> }
    ```
  - **`<Context>` as Provider (`<AuthContext value={val}>`)**
  - **`use(resource)` (Read Promise or Context Conditionally)**
    ```tsx
    const data = use(dataPromise)
    ```
  - **`useActionState`, `useFormStatus` (`react-dom`), `useOptimistic`**
    ```tsx
    const [state, formAction, isPending] = useActionState(actionFn, initialState)
    ```
  - **`Activity` (`<Activity mode="hidden">`) / `useEffectEvent`** `[EXTENDED]` (`react@19.2+` / `19.3`)

### 4.4 Code Splitting & Error Boundaries

- **`lazy()` & `<Suspense fallback={...}>`** `[EXTENDED]`
  ```tsx
  <Suspense fallback={<Spinner />}><Feeds /></Suspense>
  ```
- **Error Boundaries (`componentDidCatch` / `getDerivedStateFromError`)** `[EXTENDED]`

---

## 5. React Router DOM (`7.18.6`)

### 5.1 Package Architecture (`react-router-dom` v7)

- **Re-export over `react-router` & `react-router/dom`** `[CONTEXT]`
  ```ts
  import { createBrowserRouter, RouterProvider, Outlet, Link, Navigate, useNavigate } from "react-router-dom"
  ```

### 5.2 Router Creation & Mounting

- **`createBrowserRouter(routes, opts?)`** `[USED]`
  ```tsx
  export const router = createBrowserRouter([
    { path: "/", element: <ProtectedRoutes><GuestLayout /></ProtectedRoutes>, children: [...] }
  ])
  ```
- **`<RouterProvider router={router} />`** `[USED]`
  ```tsx
  <RouterProvider router={router} />
  ```
- **Alternative Routers (`createHashRouter`, `createMemoryRouter`, `<BrowserRouter>`)** `[EXTENDED]`

### 5.3 Route Object Configuration

- **`path` (Absolute & Relative Segments)** `[USED]`
  ```tsx
  { path: "signin", element: <Signin /> }
  ```
- **`index: true` (Index Route)** `[USED]`
  ```tsx
  { index: true, element: <Feeds /> }
  ```
- **`element` vs `Component` Property** `[USED]` / `[EXTENDED]`
  ```tsx
  { path: "profile", Component: Profile }
  ```
- **`children` (Nested Route Tree)** `[USED]`
- **Dynamic Segments (`:id`), Optional Segments (`:lang?`), Splat (`*`)** `[EXTENDED]`
  ```tsx
  { path: "/posts/:postId", element: <PostDetail /> }
  ```
- **Data Router Hooks/APIs (`loader`, `action`, `errorElement`, `ErrorBoundary`, `lazy`, `useLoaderData`, `useActionData`, `useNavigation`)** `[EXTENDED]`
  ```tsx
  { path: "/feeds", loader: feedsLoader, element: <Feeds /> }
  ```

### 5.4 Navigation & Layout Components

- **`<Outlet />` (Child Route Insertion Point)** `[USED]`
  ```tsx
  export default function GuestLayout() { return (<><Nav /><Outlet /></>) }
  ```
- **`<Link to="..." />` (Declarative Client-Side Navigation)** `[USED]`
  ```tsx
  <Link to="/profile">Profile</Link>
  ```
- **`<Navigate to="..." replace? />` (Declarative Redirect)** `[USED]`
  ```tsx
  return <Navigate to={"/auth/signin"} />
  ```
- **`<NavLink>` (`isActive`, `isPending` Render Props)** `[RELATED]`
  ```tsx
  <NavLink to="/" className={({ isActive }) => isActive ? "font-bold" : ""}>Feeds</NavLink>
  ```

### 5.5 Routing Hooks

- **`useNavigate()` (Imperative Navigation)** `[USED]`
  ```tsx
  const navigate = useNavigate()
  navigate("/")
  navigate(-1) // history back [EXTENDED]
  ```
- **Additional Routing Hooks (`useParams`, `useSearchParams`, `useLocation`, `useOutletContext`, `useMatch`)** `[EXTENDED]`
  ```tsx
  const { postId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  ```

---

## 6. React Hook Form (`7.92.0`) & `@hookform/resolvers` (`7.0.9`)

### 6.1 `useForm` Configuration & Return API

- **Invocation & Config** `[USED]`
  ```tsx
  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: { name: "Ammar", email: "ammar2026@gmail.com" },
    resolver: zodResolver(signUpSchema),
  })
  ```
- **Validation Modes (`mode: "onSubmit" | "onBlur" | "onChange" | "onTouched" | "all"`, `reValidateMode`)** `[EXTENDED]`
  ```tsx
  useForm({ mode: "onTouched", resolver: zodResolver(signInSchema) })
  ```
- **Form Configuration Options (`values`, `resetOptions`, `criteriaMode`, `shouldFocusError`, `delayError`, `disabled`)** `[EXTENDED]`

### 6.2 Field Registration & Submission

- **`register(name, options?)`** `[USED]`
  - Returns `{ name, ref, onChange, onBlur }`
  ```tsx
  <Input {...register("email")} />
  ```
  - Native Validation Rules (`required`, `minLength`, `maxLength`, `pattern`, `validate`, `valueAsNumber`, `valueAsDate`) `[RELATED]`
- **`handleSubmit(onValid, onInvalid?)`** `[USED]`
  ```tsx
  <form onSubmit={handleSubmit(handelSighnIn)}>
  ```
  - `SubmitHandler<TFieldValues>` & `SubmitErrorHandler<TFieldValues>` `[RELATED]`
  ```tsx
  type SignupFunction = Parameters<typeof handleSubmit>[0]
  ```

### 6.3 `formState` & Error Handling

- **`formState.errors`** `[USED]`
  ```tsx
  isInvalid={!!errors.email?.message}
  errorMessage={errors.email?.message}
  ```
- **Additional `formState` Flags (`isDirty`, `dirtyFields`, `touchedFields`, `isSubmitting`, `isSubmitted`, `isSubmitSuccessful`, `isValid`, `isValidating`, `submitCount`)** `[EXTENDED]`
  ```tsx
  const { isSubmitting, isValid } = formState
  ```

### 6.4 Imperative & Controlled APIs

- **`Controller` & `useController` (Controlled UI Component Integration, e.g., HeroUI `Select`)** `[RELATED]`
  ```tsx
  <Controller name="gender" control={control} render={({ field }) => <Select {...field} />} />
  ```
- **Imperative Methods (`watch`, `setValue`, `getValues`, `reset`, `resetField`, `trigger`, `setError`, `clearErrors`, `setFocus`)** `[EXTENDED]`
  ```tsx
  setError("root", { message: "Invalid credentials" })
  ```
- **Context & Dynamic Arrays (`FormProvider`, `useFormContext`, `useWatch`, `useFormState`, `useFieldArray`)** `[EXTENDED]`

### 6.5 `@hookform/resolvers/zod` (`7.0.9`)

- **`zodResolver(schema, schemaOptions?, resolverOptions?)`** `[USED]`
  ```ts
  import { zodResolver } from "@hookform/resolvers/zod"
  resolver: zodResolver(signInSchema)
  ```
- **Supports Zod v3 & Zod v4 Schemas (`Zod3Type` / `Zod4Type`)** `[CONTEXT]`
- **Resolver Options (`{ mode: "sync" | "async", raw?: boolean }`)** `[EXTENDED]`
- **Other Official Resolvers (`yup`, `joi`, `valibot`, `superstruct`, `arktype`, `standard-schema`)** `[EXTENDED]`

---

## 7. Zod (`4.6.7`)

### 7.1 Package Version Context (`zod@4.6.7`)

- **Default Entry (`zod` -> Zod v4 Classic API)** `[USED]`
  ```ts
  import * as zod from "zod"
  ```
- **Zod v4 Subpath Exports (`zod/v4`, `zod/v4/mini`, `zod/v3`, `zod/v4/core`, `zod/locales`)** `[EXTENDED]`

### 7.2 Schema Primitives & String Validations

- **`zod.object(shape)`** `[USED]`
  ```ts
  zod.object({ email: zod.string(), password: zod.string() })
  ```
- **`zod.string()` & Chained Checks** `[USED]`
  - `.nonempty(msg)` `[USED]` (alias for `.min(1, msg)`)
  - `.min(len, msg)` `[USED]`
  - `.max(len, msg)` `[USED]`
  - `.regex(pattern, msg)` `[USED]`
- **String Transforms & Validators (`.trim()`, `.toLowerCase()`, `.toUpperCase()`, `.startsWith()`, `.endsWith()`, `.includes()`, `.length()`)** `[EXTENDED]`
- **Zod v4 Top-Level Format Schemas (`z.email()`, `z.url()`, `z.uuid()`, `z.iso.date()`, `z.iso.datetime()`)** `[EXTENDED]`
  ```ts
  const emailSchema = zod.email("Please enter a valid email address")
  ```
  - Note: In Zod v4, `z.string().email()` is deprecated in favor of `z.email()` `[CONTEXT]`

### 7.3 Other Schema Types & Combinators

- **Primitives (`zod.number()`, `zod.boolean()`, `zod.bigint()`, `zod.date()`, `zod.literal()`, `zod.undefined()`, `zod.null()`, `zod.unknown()`, `zod.never()`)** `[EXTENDED]`
- **Enums (`zod.enum(["male", "female"])`)** `[RELATED]`
  ```ts
  gender: zod.enum(["male", "female"])
  ```
- **Collections (`zod.array()`, `zod.tuple()`, `zod.record()`, `zod.set()`, `zod.map()`)** `[EXTENDED]`
- **Modifiers (`.optional()`, `.nullable()`, `.nullish()`, `.default()`, `.readonly()`)** `[EXTENDED]`
- **Unions & Intersections (`zod.union()`, `zod.discriminatedUnion()`, `zod.intersection()`)** `[EXTENDED]`
- **Object Methods (`.pick()`, `.omit()`, `.partial()`, `.required()`, `.extend()`, `.strictObject()`, `.looseObject()`)** `[EXTENDED]`
- **Coercion (`zod.coerce.string()`, `zod.coerce.number()`, `zod.coerce.date()`, `zod.coerce.boolean()`)** `[EXTENDED]`

### 7.4 Refinements, Parsing & Type Inference

- **Field & Object `.refine(predicate, params)`** `[USED]`
  ```ts
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  })
  ```
- **`.superRefine(fn)` / `.check(fn)` (Zod v4 Low-Level Custom Issues)** `[EXTENDED]`
- **`.transform(fn)` & `.pipe(targetSchema)`** `[EXTENDED]`
- **Parsing Methods (`.parse()`, `.safeParse()`, `.parseAsync()`, `.safeParseAsync()`)** `[EXTENDED]`
  ```ts
  const result = signInSchema.safeParse(input)
  if (!result.success) { console.log(result.error.issues) }
  ```
- **Zod v4 Error Formatting (`zod.treeifyError(err)`, `zod.prettifyError(err)`, `zod.flattenError(err)`)** `[EXTENDED]`
- **JSON Schema Interop in Zod v4 (`zod.toJSONSchema(schema)`, `zod.fromJSONSchema(json)`)** `[EXTENDED]`
- **Static Type Extraction (`zod.infer<T>`, `zod.input<T>`, `zod.output<T>`)** `[USED]` / `[EXTENDED]`
  ```ts
  type SignInData = zod.infer<typeof signInSchema>
  ```

---

## 8. Axios (`1.21.1`) & HTTP / REST Fundamentals

### 8.1 Axios Requests & Methods

- **`axios.post(url, data?, config?)`** `[USED]`
  ```ts
  axios.post("https://route-posts.routemisr.com/users/signin", data)
  ```
- **HTTP Convenience Methods (`axios.get`, `axios.put`, `axios.patch`, `axios.delete`, `axios.head`, `axios.options`)** `[EXTENDED]`
- **Generic Request (`axios(config)` / `axios.request(config)`)** `[EXTENDED]`
  ```ts
  axios.request({ method: "POST", url: "/users/signin", data })
  ```

### 8.2 Instances & Configuration

- **Custom Instance (`axios.create(config)`)** `[EXTENDED]`
  ```ts
  const api = axios.create({
    baseURL: "https://route-posts.routemisr.com",
    timeout: 10000,
    headers: { "Content-Type": "application/json" },
  })
  ```
- **Request Config (`AxiosRequestConfig`: `url`, `method`, `baseURL`, `headers`, `params`, `data`, `timeout`, `withCredentials`, `signal`, `responseType`, `onUploadProgress`)** `[EXTENDED]`
- **Global Defaults (`axios.defaults.baseURL`, `axios.defaults.headers.common`)** `[EXTENDED]`

### 8.3 Response & Error Structure

- **Resolved Response (`AxiosResponse<T>`)** `[USED]`
  ```ts
  .then((re) => { re.data.message; re.data.data.token })
  ```
  - Properties: `data`, `status`, `statusText`, `headers`, `config`, `request` `[EXTENDED]`
- **Error Handling (`AxiosError` & `.catch()`)** `[USED]`
  ```ts
  .catch((re) => { re.response.data.message })
  ```
  - Guarded Access & `axios.isAxiosError(err)` `[RELATED]`
  ```ts
  .catch((err) => {
    const msg = axios.isAxiosError(err) ? err.response?.data?.message : "Network error"
  })
  ```
  - Error Properties: `err.response`, `err.request`, `err.message`, `err.code`, `err.status` `[EXTENDED]`

### 8.4 Interceptors & Request Cancellation

- **Request & Response Interceptors (`axios.interceptors.request.use`, `axios.interceptors.response.use`, `.eject()`)** `[EXTENDED]`
  ```ts
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })
  ```
- **Cancellation via `AbortController`** `[EXTENDED]`
  ```ts
  const controller = new AbortController()
  axios.get("/posts", { signal: controller.signal })
  controller.abort()
  ```

### 8.5 HTTP, REST & Auth Fundamentals

- **HTTP Methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`)** `[CONTEXT]`
- **HTTP Status Codes (`2xx` Success, `3xx` Redirect, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `409` Conflict, `422` Unprocessable Content, `5xx` Server Error)** `[CONTEXT]`
- **Content Negotiation & Headers (`Content-Type: application/json`, `Accept`, `Authorization`)** `[CONTEXT]`
- **Token-Based Authentication (`Bearer` / JWT stored in `localStorage`)** `[INFERRED]`
- **CORS (Cross-Origin Resource Sharing & Preflight `OPTIONS`)** `[CONTEXT]`

---

## 9. HeroUI (`@heroui/react` `2.8.10`) & Framer Motion (`14.14.0`)

### 9.1 Setup, Providers & Theme Plugin

- **`heroui()` Tailwind Plugin (`src/hero.ts`)** `[USED]`
  ```ts
  import { heroui } from "@heroui/react"
  export default heroui()
  ```
- **`<HeroUIProvider>` (Root Context, Routing & Locale Config)** `[USED]`
  ```tsx
  <HeroUIProvider navigate={navigate} useHref={useHref}>
  ```
- **`<ToastProvider>` & Toast Queue API** `[USED]`
  ```tsx
  <ToastProvider placement="top-center" />
  ```
  - `addToast({ title, description, color, timeout, variant })` `[USED]`
  - `closeAll()` `[USED]`
  - `closeToast(key)`, `useToast()`, `getToastQueue()` `[EXTENDED]`

### 9.2 Components Used in Project

- **`Navbar`, `NavbarBrand`, `NavbarContent`, `NavbarItem`** `[USED]`
  ```tsx
  <Navbar>
    <NavbarBrand><p>Circle</p></NavbarBrand>
    <NavbarContent justify="center">
      <NavbarItem isActive><Link to="/">Feeds</Link></NavbarItem>
    </NavbarContent>
  </Navbar>
  ```
  - Related Navbar Components: `NavbarMenu`, `NavbarMenuToggle`, `NavbarMenuItem` `[EXTENDED]`
- **`Input`** `[USED]`
  - Props Used: `label`, `placeholder`, `type`, `isRequired`, `isInvalid`, `errorMessage`, `validationBehavior="aria"`, `variant="bordered"`, `labelPlacement="outside-top"`, `classNames={{ label, inputWrapper, input }}`
  - Related Props: `value`, `defaultValue`, `onValueChange`, `startContent`, `endContent`, `isClearable`, `isDisabled`, `isReadOnly`, `size`, `radius`, `color` `[EXTENDED]`
- **`Select` & `SelectItem`** `[USED]`
  - Props Used: `label`, `placeholder`, `isRequired`, `isInvalid`, `errorMessage`, `validationBehavior="aria"`, `variant="bordered"`, `labelPlacement="outside-top"`, `classNames={{ label, trigger, value }}`
  - Related Props: `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`, `selectionMode="single" | "multiple"`, `items` `[EXTENDED]`
- **`Button`** `[USED]`
  - Props Used: `isLoading`, `type="submit"`, `variant="flat"`, `color="danger"`, `onPress`, `className`
  - React Aria `onPress` vs DOM `onClick` (Unified Pointer/Keyboard Accessibility) `[CONTEXT]`
  - Related Props: `isDisabled`, `isIconOnly`, `startContent`, `endContent`, `spinner`, `disableRipple` `[EXTENDED]`

### 9.3 Slot Styling & Underlying Architecture

- **Slot-Based `classNames` Override Pattern (`tailwind-variants`)** `[USED]`
  ```tsx
  classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3" }}
  ```
- **React Aria Integration (`@react-aria/*`, `validationBehavior="aria" | "native"`)** `[USED]` / `[CONTEXT]`
- **Extended HeroUI Component Catalog (`Form`, `Card`, `Modal`, `Drawer`, `Dropdown`, `Avatar`, `User`, `Tabs`, `Table`, `Pagination`, `Skeleton`, `Spinner`, `Chip`, `Badge`, `Tooltip`, `Popover`, `DatePicker`, `Switch`, `Checkbox`, `RadioGroup`)** `[EXTENDED]`

### 9.4 Framer Motion (`14.14.0` — Installed Dependency)

- **Installed Package Role (HeroUI Transition Dependency)** `[INFERRED]`
- **Core Motion Primitives (`motion.div`, `AnimatePresence`, `initial`, `animate`, `exit`, `transition`, `variants`, `MotionConfig`)** `[EXTENDED]`
  ```tsx
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
  ```

---

## 10. Tailwind CSS v4 (`4.3.5`) & CSS3

### 10.1 Tailwind CSS v4 CSS-First Configuration (`src/index.css`)

- **`@import "tailwindcss"`** `[USED]`
- **`@plugin './hero.ts'` (JS Plugin Loading)** `[USED]`
- **`@source '../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}'` (Content Scanning)** `[USED]`
- **`@custom-variant dark (&:is(.dark *))` (Class-Based Dark Mode)** `[USED]`
- **`@theme` Design Tokens (`--color-primary: #3971FF`)** `[USED]`
  - Generates `bg-primary`, `text-primary`, `border-primary` automatically `[CONTEXT]`
- **Additional v4 Directives (`@utility`, `@variant`, `@layer`, `@reference`)** `[EXTENDED]`

### 10.2 Utility Categories & Patterns Used

- **Layout & Positioning (`grid`, `grid-cols-2`, `flex`, `flex-col`, `flex-wrap`, `relative`, `absolute`, `inset-0`, `z-2`, `min-h-dvh`, `min-h-0`)** `[USED]`
- **Alignment & Spacing (`items-center`, `justify-center`, `gap-4`, `gap-6`, `mb-2`, `mb-4`, `mb-8`, `px-4`, `py-3`, `py-3.5`)** `[USED]`
- **Sizing (`w-full`, `w-80`, `h-full`, `h-20`, `max-w-120`, `max-w-none`, `w-[110%]`)** `[USED]`
  - Numeric Spacing Multiplier (`max-w-120` -> `30rem` in Tailwind v4) `[CONTEXT]`
- **Typography (`text-6xl`, `text-xl`, `text-lg`, `text-[32px]`, `text-[36px]`, `font-bold`, `font-semibold`, `underline`)** `[USED]`
- **Colors & Opacity (`bg-primary`, `bg-white`, `text-white`, `text-primary`, `text-gray-600`, `opacity-30`)** `[USED]`
- **Borders & Shapes (`rounded-lg`, `rounded-[8px]`, `rounded-tr-[80px]`, `rounded-bl-[80px]`, `overflow-hidden`)** `[USED]`
- **Transforms & Media (`-translate-x-1/2`, `left-1/2`, `top-0`, `object-cover`)** `[USED]`
- **Responsive Prefixes (`hidden sm:flex`)** `[USED]`
- **Interactive & State Variants (`hover:`, `focus:`, `focus-visible:`, `disabled:`, `dark:`, `group-hover:`, `data-[*]:`)** `[EXTENDED]`

### 10.3 CSS3 Fundamentals

- **CSS Custom Properties (`--color-primary`, `var(--color-primary)`)** `[USED]` / `[CONTEXT]`
- **CSS Grid & Flexbox** `[USED]`
- **Stacking Context & `z-index`** `[USED]`
- **Dynamic Viewport Units (`dvh`)** `[USED]`
- **Specificity, Cascade & `@layer`** `[CONTEXT]`

---

## 11. Browser APIs & Web Platform Fundamentals

### 11.1 Web Storage API

- **`localStorage.setItem(key, value)`** `[USED]`
  ```ts
  localStorage.setItem("token", re.data.data.token)
  ```
- **`localStorage.getItem(key)`** `[USED]`
  ```ts
  localStorage.getItem("token")
  ```
- **`localStorage.removeItem(key)`** `[USED]`
  ```ts
  localStorage.removeItem("token")
  ```
- **Related Storage APIs (`localStorage.clear()`, `localStorage.key()`, `sessionStorage`, `StorageEvent` cross-tab sync)** `[EXTENDED]`
- **Security Considerations (XSS Exposure of JWT in `localStorage` vs `HttpOnly` Cookies)** `[CONTEXT]`

### 11.2 DOM API & HTML5

- **`document.getElementById("root")`** `[USED]`
- **HTML5 Document Skeleton (`index.html`)** `[USED]`
  - `<!doctype html>`, `<html lang="en">`, `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<script type="module" src="/src/main.tsx">`
- **Semantic & Form Elements (`<section>`, `<form>`, `<input type="date">`, `aria-current="page"`)** `[USED]`
- **History API (`window.history.pushState`, `popstate` — Underlying `createBrowserRouter`)** `[CONTEXT]`
- **Fetch API (`fetch()`, `Request`, `Response`, `Headers`)** `[EXTENDED]`

---

## 12. Build Tooling, Configuration & Linting

### 12.1 Vite (`8.3.8`) & `@vitejs/plugin-react` (`6.1.2`)

- **`defineConfig` (`vite.config.ts`)** `[USED]`
  ```ts
  export default defineConfig({ plugins: [react(), tailwindcss()] })
  ```
- **NPM Scripts (`vite`, `tsc -b && vite build`, `eslint .`, `vite preview`)** `[USED]`
- **Static Asset Imports (`import Backgruond from "../assets/Backgruond img.png"`)** `[USED]`
- **`vite/client` Type Ambient (`tsconfig.app.json`)** `[USED]`
- **Environment Variables (`import.meta.env.VITE_*`), Path Aliases (`resolve.alias`), Dev Proxy (`server.proxy`)** `[EXTENDED]`
- **Rolldown / Oxc Integration in Vite 8 & `@vitejs/plugin-react` 6** `[CONTEXT]`

### 12.2 ESLint (`10.15.0`) Flat Config (`eslint.config.js`)

- **`defineConfig` & `globalIgnores(["dist"])` (`eslint/config`)** `[USED]`
- **Recommended Presets** `[USED]`
  - `js.configs.recommended` (`@eslint/js`)
  - `tseslint.configs.recommended` (`typescript-eslint`)
  - `reactHooks.configs.flat.recommended` (`eslint-plugin-react-hooks`)
  - `reactRefresh.configs.vite` (`eslint-plugin-react-refresh`)
- **`globals.browser`** `[USED]`
- **Type-Aware Lint Presets (`tseslint.configs.recommendedTypeChecked`, `strictTypeChecked`)** `[EXTENDED]`

---

## 13. Software Architecture & Design Principles

### 13.1 Project Architectural Patterns

- **Feature-Role Directory Separation** `[USED]`
  - `routes/` -> `protectedRoutes/` -> `layouts/` -> `pages/` -> `components/` + `schemas/` + `helpers/`
- **Layout Wrapper Pattern (`GuestLayout`, `LogLayout` + `<Outlet />`)** `[USED]`
- **Higher-Order Route Guard Pattern (`ProtectedRoutes`, `GuestRoutes` Wrapping Layouts)** `[USED]`
- **Schema-First Form Pipeline (Single Source of Truth: Zod Schema -> `zod.infer` Type + `zodResolver` Validation)** `[USED]`
- **Unidirectional Data Flow & Component Composition** `[USED]`

### 13.2 Supporting Design & Engineering Principles

- **Separation of Concerns (Validation in `schemas/`, Date Logic in `helpers/`, Routing in `routes/`)** `[USED]`
- **Single Responsibility Principle (SRP)** `[CONTEXT]`
- **Fail-Fast Client Validation Before Network Request** `[USED]`
- **Service Layer Abstraction (Extracting `axios.create` + Auth Endpoints Out of Page Components)** `[EXTENDED]`
- **Auth State Reactivity (Replacing Synchronous `localStorage` Reads with React Context / Reactive Store)** `[EXTENDED]`
- **SPA Routing Fallback (Server Rewrite of Unknown Paths to `index.html`)** `[CONTEXT]`
