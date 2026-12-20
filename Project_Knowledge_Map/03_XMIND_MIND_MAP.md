# Circle — Knowledge Map

> Level 1 Direct Usage (`[USED]`) — Organized into Sheet sections for XMind. Note: XMind Markdown import creates a single sheet tree by default; split `Sheet 2`–`Sheet 9` into separate XMind sheets manually if desired.

## Sheet 1: Master Overview

- JavaScript & TypeScript
  - ES Modules
  - Functions & Classes
  - Destructuring & Operators
  - Async / Promises
  - Regular Expressions
  - TypeScript Type System
- React & React DOM
  - Root Mounting
  - Components & JSX
  - Hooks (`useState`, `useEffect`, `useContext`, `useRef`)
  - Context API (`tokenContext`)
- Routing & Navigation
  - `createBrowserRouter` & `RouterProvider`
  - Nested Layouts (`GuestLayout`, `LogLayout`, `Outlet`)
  - Auth & Guest Guards (`Navigate`)
  - `Link`, `NavLink`, `useNavigate`, `useParams`
- Forms & Validation
  - React Hook Form (`useForm`, `register`, `handleSubmit`)
  - Zod v4 Schemas & Refinements
  - `@hookform/resolvers/zod` (`zodResolver`)
  - Controlled HeroUI Forms
- HTTP & Networking
  - Axios Methods (`get`, `post`, `put`, `patch`, `delete`)
  - Auth Headers & `FormData`
  - Response & Error Handling
  - Route Posts REST Endpoints
- HeroUI & Lucide Icons
  - `HeroUIProvider` & `ToastProvider`
  - `addToast` & `closeAll`
  - Layout, Form & Overlay Components
  - Lucide React Icons
- Tailwind CSS v4 & Web Platform
  - `@import`, `@plugin`, `@source`, `@theme`, `@layer`, `@apply`
  - Grid, Flexbox, Spacing & Theme Tokens
  - `localStorage`, `FormData`, `File`, `Blob`, Object URL
  - DOM, `Date` & HTML5 / ARIA
- Build Tooling, Architecture & Integrations
  - Vite, TypeScript Config & ESLint Flat Config
  - Architectural & Design Patterns
  - Cross-Technology Integrations

## Sheet 2: JavaScript & TypeScript

### ES Modules

- Default Import
  `import axios from "axios"`
- Named Import
  `import { useContext, useEffect, useState } from "react"`
- Namespace Import
  `import * as zod from "zod"`
- Type-Only Import
  `import type { User } from "../interfaces/user"`
- Inline Type Import
  `import { createContext, type ReactNode } from "react"`
- Side-Effect CSS Import
  `import "./index.css"`
- Static PNG Asset Import
  `import Backgruond from "../assets/Backgruond img.png"`
- Explicit `.tsx` Import
  `import App from "./App.tsx"`
- Default Export
  `export default function App() {}`
- Named Export
  `export const router = createBrowserRouter([...])`

### Variables, Functions & Classes

- `const` Declarations
  `const [isLoading, setIsLoading] = useState(false)`
- Function Declarations
  `function isValidUser() {}`
- Arrow Functions
  `useEffect(() => () => closeAll(), [])`
- Implicit Arrow Return
  `(date) => isAtLeast18(date)`
- Parameter Destructuring
  `function ProtectedRoutes({ children }: protectedRoutesProps) {}`
- Default Parameter Value
  `function CommentCard({ mine = false }: CommentCardProps) {}`
- Optional Parameters
  `async createPost(text?: string, file?: File | null) {}`
- Class & Instance Property
  `class PostServices { domain = "https://route-posts.routemisr.com"; }`
- Async Instance Method
  `async getPosts(): Promise<PostsApiResponse> {}`
- Singleton Export
  `const PostService = new PostServices(); export default PostService;`
- Context Binding (`.bind`)
  `PostService.createComment.bind(PostService)`

### Objects, Arrays, Strings & Operators

- Object Shorthand
  `{ password, newPassword }`
- Array `.map()` Rendering
  `comments?.map((comment) => <CommentCard key={comment._id} />)`
- Template Literals
  `` `Bearer ${localStorage.getItem("token")}` ``
- String `.trim()` & `.split()`
  `content.trim(); toEgDate(date).split(",")[0]`
- Object Destructuring
  `const { user, signout } = useContext(tokenContext)`
- Aliased Destructuring
  `const { user: profile } = useContext(tokenContext)`
- Nested Destructuring
  `const { formState: { errors } } = useForm(...)`
- Array Destructuring
  `const [content, setContent] = useState("")`
- JSX Prop Spread
  `{...register("email")}`
- Optional Chaining
  `fileInputRef.current?.files; onClose?.()`
- Nullish Coalescing
  `topComment ?? nComment`
- Logical Short-Circuiting
  `text && formData.append("body", text)`
- Double Negation Coercion
  `!!localStorage.getItem("token")`
- Ternary Conditional
  `useTokenContext ? children : <Navigate to="/auth/signin" />`
- Equality & Comparison
  `user?._id === post.user._id; error.response.status == 401`
- Early Return Guard
  `if (!trimmedContent || isSubmitting) return;`

### Asynchronous Programming

- Promise Chaining
  `axios.post(url, data).then(...).catch(...).finally(...)`
- `async` / `await`
  `const res = await PostService.getPosts()`
- `try` / `catch` / `finally`
  `try { await onSubmit(...); } catch (error) {} finally { setIsSubmitting(false); }`

### Regular Expressions

- Regex Literal
  `/^[a-zA-Z\s]+$/`
- Anchors (`^`, `$`)
  `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Character Classes
  `/[a-z]/; /[A-Z]/; /[A-Za-z\d@$!%*?&]+/`
- Negated Class
  `/[^\s@]+/`
- Shorthands (`\s`, `\d`, `.`)
  `/\s/; /\d/`
- Quantifier (`+`)
  `/[a-zA-Z\s]+/`
- Grouping & Alternation
  `/(male|female)/`
- Positive Lookahead
  `/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/`
- Case-Insensitive Flag
  `/^(male|female)$/i`

### TypeScript Type System

- `interface` Declaration
  `export interface PostUser { _id: string; name: string; }`
- Interface Inheritance
  `export interface Comment extends CommentBase { repliesCount: number; }`
- `type` Alias
  `export type TopComment = CommentBase`
- Union & Literal Unions
  `gender: "male" | "female"; sharedPost: Post | null`
- Array Type Annotation
  `posts: Post[]; likes: string[]`
- Optional Properties
  `body?: string; onClose?: () => void`
- Function Signatures
  `signout: () => void`
- Generics (`useState`, `useRef`, `axios.get`, `createContext`, `Promise`)
  `useState<User | undefined>(); axios.get<PostsApiResponse>(url)`
- React Type Utilities
  `Dispatch<SetStateAction<boolean>>; ReactNode`
- `typeof` & `Parameters<T>`
  `type SignupFunction = Parameters<typeof handleSubmit>[0]`
- `zod.infer<T>`
  `type SignInData = zod.infer<typeof signInSchema>`
- Explicit Type Annotation
  `const editFlag: boolean = user?._id === post.user._id`
- Non-Null Assertion (`!`)
  `document.getElementById("root")!; post.topComment!._id`

## Sheet 3: React & React DOM

### Mounting & Components

- `createRoot().render()`
  `createRoot(document.getElementById("root")!).render(<App />)`
- Function Components
  `export default function GuestLayout() { return <><Nav /><Outlet /></>; }`
- Local Helper Components
  `function StatItem({ icon, value, label }) {}`
- `children` Composition
  `<ProtectedRoutes><GuestLayout /></ProtectedRoutes>`
- JSX Fragments
  `<><Nav /><Outlet /></>`
- Conditional Rendering
  `{post.body && <p>{post.body}</p>}`
- List Rendering & `key`
  `{comments?.map((c) => <CommentCard key={c._id} />)}`
- Callback & Element Props
  `startContent={<Pencil size={16} />}`

### React Hooks

- `useState`
  - Primitive & Object State
    `const [content, setContent] = useState("")`
  - Lazy Expression Initializer
    `const [useTokenContext, setTokenContext] = useState(!!localStorage.getItem("token"))`
- `useEffect`
  - Mount-Only (`[]`)
    `useEffect(() => { getSetPosts() }, [])`
  - Dependency-Tracked (`[dep]`)
    `useEffect(() => { getSetUserPosts() }, [profile])`
  - Cleanup Return
    `return () => { URL.revokeObjectURL(url) }`
- `useContext`
  `const { user, signout } = useContext(tokenContext)`
- `useRef`
  `const fileInputRef = useRef<HTMLInputElement>(null); fileInputRef.current?.click()`

### Context API

- `createContext`
  `export const tokenContext = createContext<{ ... }>({ ... })`
- `Context.Provider`
  `<tokenContext.Provider value={{ useTokenContext, setTokenContext, user, signout }}>`

## Sheet 4: Routing & Navigation

### Data Router

- `createBrowserRouter`
  `export const router = createBrowserRouter([{ path: "/", element: ..., children: [...] }])`
- `RouterProvider`
  `<RouterProvider router={router} />`
- Route Tree Features
  - Index Route
    `{ index: true, element: <Feeds /> }`
  - Static Paths
    `{ path: "/profile", element: <Profile /> }`
  - Dynamic Param Path
    `{ path: "/:postId", element: <PostDetails /> }`
  - Nested Auth Routes
    `{ path: "/auth", children: [{ path: "signin" }, { path: "signup" }] }`

### Layouts, Guards & Navigation

- `<Outlet />`
  `<Nav /><Outlet />`
- `<Navigate />`
  `return useTokenContext ? children : <Navigate to={"/auth/signin"} />`
- `<Link />`
  `<Link to={"/auth/signup"}>Sign Up</Link>`
- `<NavLink />`
  `<NavLink aria-current="page" to="/profile">Profile</NavLink>`
- `useNavigate()`
  ``const navigate = useNavigate(); navigate(`/${post.id}`)``
- `useParams()`
  `const { postId } = useParams()`

## Sheet 5: Forms & Validation

### React Hook Form

- `useForm({ resolver, defaultValues })`
  `useForm({ defaultValues: {...}, resolver: zodResolver(signUpSchema) })`
- `register(name)`
  `<Input {...register("email")} />`
- `handleSubmit(fn)`
  `<form onSubmit={handleSubmit(handelSighnIn)}>`
- `formState.errors`
  `isInvalid={!!errors.email?.message}; errorMessage={errors.email?.message}`

### Zod v4 & Resolver

- `zodResolver`
  `resolver: zodResolver(signInSchema)`
- `zod.object`
  `export const signInSchema = zod.object({ email: ..., password: ... })`
- String Constraints
  `zod.string().nonempty("...").min(8, "...").max(32, "...").regex(..., "...")`
- Field `.refine`
  `.refine((date) => isAtLeast18(date), { message: "You must be at least 18 years old" })`
- Cross-Field `.refine`
  `.refine((data) => data.password === data.rePassword, { message: "Passwords do not match", path: ["rePassword"] })`
- `zod.infer`
  `type SignInData = zod.infer<typeof signInSchema>`

### Controlled Forms

- State + `onValueChange`
  `<Textarea value={content} onValueChange={setContent} />`

## Sheet 6: HTTP & Networking

### Axios Requests & Configuration

- `axios.get<T>`
  `await axios.get<PostsApiResponse>(this.domain + "/posts", { headers })`
- `axios.post`
  `await axios.post(this.domain + "/posts", formData, { headers })`
- `axios.put`
  `await axios.put(this.domain + "/posts/" + postId, formData, { headers })`
- `axios.patch`
  `await axios.patch(this.domain + "/users/change-password", { password, newPassword }, { headers })`
- `axios.delete`
  `await axios.delete(this.domain + "/posts/" + postId, { headers })`
- `Authorization` Header
  ``headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }``
- Custom `token` Header
  `headers: { token: localStorage.getItem("token") }`
- JSON Content Header
  `"Content-Type": "application/json"`
- Binary `blob` Response
  `axios.get<Blob>(url, { responseType: "blob" })`
- `FormData` Payload
  `formData.append("body", text); formData.append("image", file)`

### Response & Error Handling

- Data Unwrapping
  `postsRes.data; res.data.data.user`
- Status `401` Handling
  `if (error.response && error.response.status == 401) { localStorage.removeItem("token"); }`
- Error Messages
  `re.response.data.message; error.message`

### Consumed REST Endpoints (`route-posts.routemisr.com`)

- Auth & User Endpoints
  - `POST /users/signin`
  - `POST /users/signup`
  - `GET /users/profile-data`
  - `PATCH /users/change-password`
- Post & Comment Endpoints
  - `GET /posts`, `GET /users/:userId/posts`, `GET /posts/:postId`
  - `POST /posts`, `PUT /posts/:postId`, `DELETE /posts/:postId`
  - `GET /posts/:postId/comments`
  - `POST /posts/:postId/comments`, `PUT /posts/:postId/comments/:commentId`, `DELETE /posts/:postId/comments/:commentId`

## Sheet 7: HeroUI & Lucide Icons

### HeroUI Providers & Toasts

- `HeroUIProvider`
  `<HeroUIProvider><ToastProvider placement="top-center" /><RouterProvider /></HeroUIProvider>`
- `heroui()` Tailwind Plugin
  `import { heroui } from "@heroui/react"; export default heroui();`
- `addToast`
  `addToast({ title: "error", description: error.message, color: "danger" })`
- `closeAll`
  `closeAll()`

### HeroUI Components

- Navigation
  `Navbar`, `NavbarBrand`, `NavbarContent`, `NavbarItem`
- Layout & Surfaces
  `Card`, `CardHeader`, `CardBody`, `CardFooter`, `Divider`
- Avatar
  `<Avatar src={user?.photo} name={user?.name} size="sm" isBordered />`
- Button
  `<Button isIconOnly isLoading={isSubmitting} onPress={handleSubmit} />`
- Form Controls
  - `Input` (`validationBehavior="aria"`, `isInvalid`, `errorMessage`, `onValueChange`)
  - `Textarea` (`minRows`, `maxRows`, `onValueChange`)
  - `Select` & `SelectItem` (`key="male"`, `key="female"`)
- Overlay Menu
  `Dropdown`, `DropdownTrigger`, `DropdownMenu` (`onAction`), `DropdownItem`
- Slot Styling
  `classNames={{ inputWrapper: "...", input: "text-sm" }}`

### Lucide React Icons

- Used Icons
  `Bookmark`, `CalendarClock`, `CalendarDays`, `Camera`, `FileText`, `Globe`, `Heart`, `ImagePlus`, `LockKeyhole`, `Mail`, `MessageCircle`, `MoreHorizontal`, `Pencil`, `Send`, `Share2`, `ShieldCheck`, `Trash2`, `UserRound`, `Users`, `X`
- Icon Props
  `<Heart size={19} fill={isLiked ? "currentColor" : "none"} />`

## Sheet 8: Tailwind CSS v4 & Web Platform

### Tailwind CSS v4 (`src/index.css`)

- `@import "tailwindcss"`
- `@plugin './hero.ts'`
- `@source '../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}'`
- `@custom-variant dark (&:is(.dark *))`
- `@theme` Token
  `@theme { --color-primary: #3971FF; }`
- `@layer components` & `@apply`
  `.active { @apply text-primary font-bold bg-gray-200 border-1 border-primary }`
- JSX Utilities
  - Grid & Flex (`lg:grid-cols-[minmax(0,1fr)_340px]`, `flex-1`, `min-w-0`)
  - Positioning (`relative`, `absolute`, `inset-0`, `z-2`, `-translate-x-1/2`)
  - Gradients & Corners (`bg-linear-to-r`, `rounded-tr-[80px]`, `rounded-bl-[80px]`)
  - Wrapping & States (`wrap-anywhere`, `wrap-break-word`, `hover:`, `focus-within:`)

### Browser & Web Platform APIs

- `localStorage`
  `localStorage.getItem("token"); localStorage.setItem("token", t); localStorage.removeItem("token")`
- `FormData`, `Blob`, `File`
  `new FormData(); new File([blob], filename, { type: blob.type })`
- Object URL
  `URL.createObjectURL(file); URL.revokeObjectURL(url)`
- File Input DOM Ref
  `fileInputRef.current?.files[0]`
- `document.getElementById`
  `document.getElementById("root")!`
- `Date` API
  `new Date(date).toLocaleString("en-EG")`
- Diagnostics & Alert
  `console.log; console.error; alert("New passwords do not match")`

### HTML5 & Accessibility

- Document Entry (`index.html`)
  `<div id="root"></div><script type="module" src="/src/main.tsx"></script>`
- Semantic Elements
  `<section>`, `<main>`, `<aside>`, `<form>`, `<label>`, `<input type="file" accept="image/*" hidden>`, `<img loading="lazy">`
- ARIA Attributes
  `aria-label`, `aria-current="page"`, `aria-pressed`

## Sheet 9: Build Tooling, Architecture & Integrations

### Build & Static Analysis

- Vite (`vite.config.ts`)
  `defineConfig({ plugins: [react(), tailwindcss()] })`
- NPM Scripts
  `vite`, `tsc -b && vite build`, `eslint .`, `vite preview`
- TypeScript Config (`tsconfig*.json`)
  - Project References (`tsconfig.app.json`, `tsconfig.node.json`)
  - `moduleResolution: "bundler"`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: "react-jsx"`
  - `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- ESLint Flat Config (`eslint.config.js`)
  `defineConfig([globalIgnores(["dist"]), { extends: [js, tseslint, reactHooks, reactRefresh] }])`

### Architectural & Design Patterns

- Feature-Layered Folder Structure (`pages`, `components`, `layouts`, `protectedRoutes`, `routes`, `contexts`, `services`, `schemas`, `interfaces`, `helpers`)
- Layout Wrapper (`GuestLayout` / `LogLayout` + `<Outlet />`)
- Route Guard (`ProtectedRoutes` / `GuestRoutes` + `<Navigate />`)
- Context Provider (`TokenContextProvider`)
- Service Layer Singleton (`PostServices` -> `PostService`)
- Dual-Mode Create/Edit Composers (`PostComposer`, `CommentComposer`)
- Lifting State Refresh Callbacks (`getSetPosts`, `getSetComments`, `onPostCreated`)
- Declarative Schema Validation (`signInSchema`, `signUpSchema`)
- Object URL Effect Cleanup

### Cross-Technology Integrations

- React Hook Form + Zod + HeroUI (`zodResolver` + `{...register}` + `validationBehavior="aria"`)
- React Router + `tokenContext` (`ProtectedRoutes` / `GuestRoutes`)
- React Router `<NavLink>` + Tailwind `@layer components` (`.active`)
- Vite + Tailwind v4 + HeroUI (`@tailwindcss/vite` + `@plugin` + `@source`)
- HeroUI `ToastProvider` + Axios Auth Errors (`addToast` / `closeAll`)
- Axios + `localStorage` + `TokenContextProvider` (`setTokenContext` -> `useEffect` -> `401` reset)
- File Input `useRef` + `URL.createObjectURL` + `FormData` + Axios (`PostComposer` -> `PostService`)
