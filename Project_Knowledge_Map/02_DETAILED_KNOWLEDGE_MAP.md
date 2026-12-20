# Circle — Detailed Technical Knowledge Map

> Classification Scope: Level 1 Direct Usage (`[USED]`) only. All items, APIs, syntax patterns, architectures, and integrations are verified from the project source and configuration files.

---

## 1. JavaScript & TypeScript `[USED]`

### 1.1 ES Modules (`"type": "module"`)

- **Default Import**
  ```ts
  import axios from "axios";
  ```
- **Named Import**
  ```ts
  import { useContext, useEffect, useState } from "react";
  ```
- **Namespace Import**
  ```ts
  import * as zod from "zod";
  ```
- **Type-Only Import Declaration** (`verbatimModuleSyntax`)
  ```ts
  import type { User } from "../interfaces/user";
  ```
- **Inline Type-Only Import Specifier**
  ```ts
  import { createContext, type Dispatch, type ReactNode, type SetStateAction } from "react";
  ```
- **Side-Effect Stylesheet Import**
  ```ts
  import "./index.css";
  ```
- **Static Asset Import** (Vite bundler resolution)
  ```ts
  import Backgruond from "../assets/Backgruond img.png";
  ```
- **Explicit `.tsx` Extension Import** (`allowImportingTsExtensions`)
  ```ts
  import App from "./App.tsx";
  ```
- **Default Export**
  ```ts
  export default function App() {}
  ```
- **Named Export**
  ```ts
  export const router = createBrowserRouter([...]);
  ```

### 1.2 Variables, Functions & Scope

- **Immutable Block-Scoped Constants (`const`)**
  ```ts
  const [isLoading, setIsLoading] = useState(false);
  ```
- **Function Declaration**
  ```ts
  function isValidUser() {}
  ```
- **Arrow Function Expression**
  ```ts
  useEffect(() => () => closeAll(), []);
  ```
- **Implicit Expression Return in Arrow Function**
  ```ts
  .refine((date) => isAtLeast18(date), { message: "You must be at least 18 years old" })
  ```
- **Parameter Destructuring**
  ```ts
  export default function ProtectedRoutes({ children }: protectedRoutesProps) {}
  ```
- **Default Parameter Values**
  ```ts
  export default function CommentCard({ mine = false }: CommentCardProps) {}
  ```
- **Optional Function Parameters**
  ```ts
  async createPost(text?: string, file?: File | null) {}
  ```

### 1.3 Classes & Method Binding

- **Class Declaration & Instance Property**
  ```ts
  class PostServices {
    domain = "https://route-posts.routemisr.com";
  }
  ```
- **Async Class Method**
  ```ts
  async getPosts(): Promise<PostsApiResponse> {
    return (await axios.get<PostsApiResponse>(this.domain + "/posts")).data;
  }
  ```
- **Singleton Instance Export**
  ```ts
  const PostService = new PostServices();
  export default PostService;
  ```
- **`this` Context Preservation via `Function.prototype.bind`**
  ```tsx
  <CommentComposer onSubmit={PostService.createComment.bind(PostService)} />
  ```

### 1.4 Data Structures & Built-in Methods

- **Object Literal & Property Shorthand**
  ```ts
  { password, newPassword }
  ```
- **Array Mapping to JSX**
  ```tsx
  usePostsRes?.data.posts.map((post: Post) => <PostCard key={post.id} post={post} />)
  ```
- **Template Literals & Conditional Interpolation**
  ```ts
  `What's on your mind${user ? `, ${user.name}` : ""}?`
  ```
- **String Concatenation**
  ```ts
  this.domain + "/users/" + userId + "/posts"
  ```
- **String Trimming & Splitting**
  ```ts
  const trimmedContent = content.trim();
  toEgDate(profile.dateOfBirth).split(",")[0];
  ```

### 1.5 Destructuring, Spread & Operators

- **Object Destructuring**
  ```ts
  const { user, signout } = useContext(tokenContext);
  ```
- **Aliased Object Destructuring**
  ```ts
  const { user: profile } = useContext(tokenContext);
  ```
- **Nested Object Destructuring**
  ```ts
  const { handleSubmit, register, formState: { errors } } = useForm(...);
  ```
- **Array Destructuring**
  ```ts
  const [content, setContent] = useState("");
  ```
- **JSX Prop Spread**
  ```tsx
  <Input {...register("email")} />
  ```
- **Optional Chaining (`?.`) & Optional Call (`?.()`)**
  ```ts
  fileInputRef.current?.files;
  onClose?.();
  ```
- **Nullish Coalescing (`??`)**
  ```ts
  const comment = topComment ?? nComment;
  ```
- **Logical Short-Circuiting (`&&`, `||`)**
  ```ts
  text && formData.append("body", text);
  if (!trimmedContent || isSubmitting) return;
  ```
- **Double Negation Boolean Coercion (`!!`)**
  ```ts
  isInvalid={!!errors.email?.message}
  ```
- **Conditional (Ternary) Operator (`?:`)**
  ```tsx
  return useTokenContext ? children : <Navigate to={"/auth/signin"} />;
  ```
- **Equality & Comparison Operators (`===`, `!==`, `==`, `>=`)**
  ```ts
  error.response.status == 401;
  user?._id === post.user._id;
  new Date() >= eighteenthBirthday;
  ```
- **Early Return Guard Clause**
  ```ts
  if (!text && !file) return undefined;
  ```

### 1.6 Asynchronous Programming

- **Promise Chaining (`.then` / `.catch` / `.finally`)**
  ```ts
  axios.post(url, data)
    .then((re) => {})
    .catch((re) => {})
    .finally(() => setIsLoading(false));
  ```
- **`async` / `await` Functions**
  ```ts
  async function getSetPosts() {
    const res = await PostService.getPosts();
    setPostsRes(res);
  }
  ```
- **`try` / `catch` / `finally` Error Handling**
  ```ts
  try {
    setIsSubmitting(true);
    await onSubmit(postId, trimmedContent);
  } catch (error) {
    console.error("Failed to create comment:", error);
  } finally {
    setIsSubmitting(false);
  }
  ```

### 1.7 Regular Expressions

- **Regex Literal**
  ```ts
  /^[a-zA-Z\s]+$/
  ```
- **Start and End Anchors (`^`, `$`)**
  ```ts
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  ```
- **Character Classes & Ranges (`[a-z]`, `[A-Z]`, `[a-zA-Z]`)**
  ```ts
  /[a-z]/
  ```
- **Negated Character Class (`[^...]`)**
  ```ts
  /[^\s@]+/
  ```
- **Character Escapes & Shorthands (`\s`, `\d`, `.`)**
  ```ts
  /\s/
  /\d/
  ```
- **One-or-More Quantifier (`+`)**
  ```ts
  /[A-Za-z\d@$!%*?&]+/
  ```
- **Grouping & Alternation (`(...)`, `|`)**
  ```ts
  /(male|female)/
  ```
- **Positive Lookahead Assertions (`(?=...)`)**
  ```ts
  /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/
  ```
- **Case-Insensitive Flag (`i`)**
  ```ts
  /^(male|female)$/i
  ```
- **Applied Validation Patterns**
  - Name (letters & spaces): `/^[a-zA-Z\s]+$/`
  - Email: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - Gender: `/^(male|female)$/i`
  - Strong Password: `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/`

### 1.8 TypeScript Type System

- **Interface Declaration**
  ```ts
  export interface PostUser {
    _id: string;
    name: string;
    username: string;
    photo: string;
  }
  ```
- **Interface Inheritance (`extends`)**
  ```ts
  export interface Comment extends CommentBase {
    repliesCount: number;
  }
  ```
- **Type Alias**
  ```ts
  export type TopComment = CommentBase;
  ```
- **Union & Literal Union Types**
  ```ts
  gender: "male" | "female";
  sharedPost: Post | null;
  ```
- **Array Type Annotation (`T[]`)**
  ```ts
  posts: Post[];
  likes: string[];
  ```
- **Optional Interface/Type Properties**
  ```ts
  body?: string;
  onClose?: () => void;
  ```
- **Function Type Signatures**
  ```ts
  signout: () => void;
  onSubmit: (postId: string, text: string) => Promise<undefined | CommentsCreatedApiResponse>;
  ```
- **Generic Type Arguments**
  - Hook state & ref: `useState<User | undefined>()`, `useRef<HTMLInputElement>(null)`
  - HTTP response typing: `axios.get<PostsApiResponse>(url)`
  - Context typing: `createContext<{ useTokenContext: boolean; ... }>({ ... })`
  - Promise return typing: `Promise<File>`, `Promise<void>`
- **React Type Utilities**
  ```ts
  Dispatch<SetStateAction<boolean>>
  ReactNode
  React.ReactNode
  ```
- **`typeof` Type Query & `Parameters<T>` Utility Type**
  ```ts
  type SignupFunction = Parameters<typeof handleSubmit>[0];
  ```
- **Schema-to-Type Inference (`zod.infer`)**
  ```ts
  type SignInData = zod.infer<typeof signInSchema>;
  ```
- **Explicit Variable Type Annotations**
  ```ts
  const editFlag: boolean = user?._id === post.user._id;
  ```
- **Non-Null Assertion Operator (`!`)**
  ```ts
  document.getElementById("root")!
  post.topComment!._id
  ```

---

## 2. React & React DOM `[USED]`

> Installed Versions: `react` `19.3.1`, `react-dom` `19.3.1`

### 2.1 Application Mounting (`react-dom/client`)

- **`createRoot` & `.render()`**
  - Invocation & Parameters: DOM container element + root JSX element
  ```tsx
  createRoot(document.getElementById("root")!).render(<App />);
  ```
  - Note: `StrictMode` is commented out in `src/main.tsx` and inactive at runtime.

### 2.2 Components & JSX

- **Function Components**
  ```tsx
  export default function GuestLayout() {
    return (
      <>
        <Nav />
        <Outlet />
      </>
    );
  }
  ```
- **Module-Local Presentational Helper Components** (`StatItem`, `InfoItem`, `InfoRow` in `Profile.tsx`)
  ```tsx
  function InfoRow({ label, value }: { label: string; value: string }) {
    return <div>{label}: {value}</div>;
  }
  ```
- **Props & `children` Composition**
  ```tsx
  <ProtectedRoutes><GuestLayout /></ProtectedRoutes>
  ```
- **JSX Fragments (`<>...</>`)**
  ```tsx
  return (<><Nav /><Outlet /></>);
  ```
- **Conditional Rendering**
  - Guarded JSX (`&&`): `{post.body && <p>{post.body}</p>}`
  - Branching JSX (`?:`): `{comments ? comments.map(...) : post.topComment ? ... : ""}`
- **List Rendering with `key` Prop**
  ```tsx
  {comments?.map((comment) => <CommentCard key={comment._id} nComment={comment} ... />)}
  ```
- **Callback & JSX Element Props**
  ```tsx
  <DropdownItem key="edit" startContent={<Pencil size={16} />}>Edit</DropdownItem>
  ```

### 2.3 React Hooks

- **`useState`**
  - Invocation & Initializers: primitive (`useState(false)`, `useState("")`), typed nullable (`useState<File | null>(null)`), object state (`useState<{ flage: boolean; id: string | undefined }>`), lazy expression from storage (`useState(!!localStorage.getItem("token"))`)
  - Return Values: `[state, setState]` tuple
  ```tsx
  const [useTokenContext, setTokenContext] = useState(!!localStorage.getItem("token"));
  ```
- **`useEffect`**
  - Mount-Only Execution (`[]` dependency array)
    ```tsx
    useEffect(() => {
      getSetPosts();
    }, []);
    ```
  - Dependency-Tracked Re-execution
    ```tsx
    useEffect(() => {
      localStorage.getItem("token") && isValidUser();
    }, [useTokenContext]);
    ```
  - Effect Cleanup Function (`return () => ...`)
    ```tsx
    useEffect(() => {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => { URL.revokeObjectURL(url); };
    }, [file]);
    ```
    ```tsx
    useEffect(() => {
      return () => closeAll();
    }, []);
    ```
- **`useContext`**
  - Invocation & Return Value: reads nearest `<tokenContext.Provider>` value
  ```tsx
  const { user, signout } = useContext(tokenContext);
  ```
- **`useRef`**
  - Invocation & DOM Ref Access: holds `HTMLInputElement | null` for hidden file input click & file list access
  ```tsx
  const fileInputRef = useRef<HTMLInputElement>(null);
  fileInputRef.current?.click();
  fileInputRef.current?.files && setFile(fileInputRef.current?.files[0]);
  ```

### 2.4 Context API

- **`createContext` with Typed Default Value**
  ```tsx
  export const tokenContext = createContext<{
    useTokenContext: boolean;
    setTokenContext: Dispatch<SetStateAction<boolean>>;
    user: User | undefined;
    signout: () => void;
  }>({
    useTokenContext: false,
    setTokenContext: () => {},
    user: undefined,
    signout: () => {},
  });
  ```
- **Context Provider Wrapper Component** (`TokenContextProvider`)
  ```tsx
  return (
    <tokenContext.Provider value={{ useTokenContext, setTokenContext, user, signout }}>
      {children}
    </tokenContext.Provider>
  );
  ```

---

## 3. Routing & Navigation `[USED]`

> Installed Version: `react-router-dom` `7.18.6` (re-exporting `react-router` & `react-router/dom`)

### 3.1 Data Router Configuration

- **`createBrowserRouter`**
  - Invocation & Route Object Array (`path`, `element`, `children`, `index`)
  ```tsx
  export const router = createBrowserRouter([
    {
      path: "/",
      element: <ProtectedRoutes><GuestLayout /></ProtectedRoutes>,
      children: [
        { index: true, element: <Feeds /> },
        { path: "/profile", element: <Profile /> },
        { path: "/:postId", element: <PostDetails /> },
      ],
    },
    {
      path: "/auth",
      element: <GuestRoutes><LogLayout /></GuestRoutes>,
      children: [
        { path: "signin", element: <Signin /> },
        { path: "signup", element: <Signup /> },
      ],
    },
  ]);
  ```
- **`<RouterProvider>`**
  - Configuration: `router` prop passed in root `App.tsx`
  ```tsx
  <RouterProvider router={router} />
  ```

### 3.2 Nested Layouts & Route Guards

- **`<Outlet />`** (renders matched child route inside `GuestLayout` and `LogLayout`)
  ```tsx
  <Nav />
  <Outlet />
  ```
- **`<Navigate />`** (declarative redirect inside `ProtectedRoutes` and `GuestRoutes`)
  ```tsx
  return useTokenContext ? children : <Navigate to={"/auth/signin"} />;
  ```

### 3.3 Navigation & Route Parameters

- **`<Link>`**
  ```tsx
  <Link to={"/auth/signup"} className="font-semibold text-primary underline">Sign Up</Link>
  ```
- **`<NavLink>`** (automatic `.active` class toggle + `aria-current="page"`)
  ```tsx
  <NavLink aria-current="page" to="/profile">Profile</NavLink>
  ```
- **`useNavigate`**
  ```tsx
  const navigate = useNavigate();
  navigate(`/${post.id}`);
  ```
- **`useParams`**
  ```tsx
  const { postId } = useParams();
  ```

---

## 4. Forms & Schema Validation `[USED]`

> Installed Versions: `react-hook-form` `7.92.0`, `zod` `4.6.7`, `@hookform/resolvers` `7.0.9`

### 4.1 React Hook Form (`react-hook-form`)

- **`useForm` Configuration**
  - Options: `resolver`, `defaultValues`
  - Return Properties: `handleSubmit`, `register`, `formState: { errors }`
  ```tsx
  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: { name: "Ammar", email: "ammar2026@gmail.com", ... },
    resolver: zodResolver(signUpSchema),
  });
  ```
- **`register(name)` Field Registration**
  ```tsx
  <Input {...register("email")} />
  ```
- **`handleSubmit(onValid)` Form Submission Handler**
  ```tsx
  <form onSubmit={handleSubmit(handelSighnIn)}></form>
  ```
- **Error State Extraction (`formState.errors`)**
  ```tsx
  isInvalid={!!errors.email?.message}
  errorMessage={errors.email?.message}
  ```

### 4.2 Zod Schema Validation (`zod` v4)

- **`zod.object(shape)`**
  ```ts
  export const signInSchema = zod.object({
    email: zod.string()...,
    password: zod.string()...,
  });
  ```
- **String Validators & Constraints**
  - `zod.string()`
  - `.nonempty(message)` (active in Zod v4 classic schemas)
  - `.min(length, message)`
  - `.max(length, message)`
  - `.regex(pattern, message)`
  ```ts
  zod.string().nonempty("Name is required").min(3, "...").max(50, "...").regex(/^[a-zA-Z\s]+$/, "...")
  ```
- **Field-Level `.refine(predicate, options)`**
  ```ts
  zod.string().nonempty("Date of birth is required").refine((date) => isAtLeast18(date), {
    message: "You must be at least 18 years old",
  })
  ```
- **Object-Level Cross-Field `.refine(predicate, options)`**
  - Options: `message`, `path` (targets specific field error)
  ```ts
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  })
  ```
- **Static Type Inference (`zod.infer`)**
  ```ts
  type SignInData = zod.infer<typeof signInSchema>;
  ```

### 4.3 Hookform Resolver (`@hookform/resolvers/zod`)

- **`zodResolver(schema)`**
  ```ts
  resolver: zodResolver(signInSchema)
  ```

### 4.4 Controlled State Forms (Non-RHF)

- **Controlled Inputs via `useState` + `onValueChange`** (`PostComposer`, `CommentComposer`, `Profile` security form)
  ```tsx
  <Textarea value={content} onValueChange={setContent} />
  ```

---

## 5. HTTP & Networking `[USED]`

> Installed Version: `axios` `1.21.1`

### 5.1 Request Methods

- **`axios.get<T>(url, config)`**
  ```ts
  const postsRes = await axios.get<PostsApiResponse>(this.domain + "/posts", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  ```
- **`axios.post(url, data, config?)`** (JSON body & `FormData` body)
  ```ts
  axios.post("https://route-posts.routemisr.com/users/signin", data);
  axios.post(this.domain + "/posts", formData, { headers: { Authorization: ... } });
  ```
- **`axios.put(url, data, config)`**
  ```ts
  axios.put(this.domain + "/posts/" + postId, formData, { headers: { Authorization: ... } });
  ```
- **`axios.patch(url, data, config)`**
  ```ts
  axios.patch(this.domain + "/users/change-password", { password, newPassword }, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
  });
  ```
- **`axios.delete(url, config)`**
  ```ts
  await axios.delete(this.domain + "/posts/" + postId, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  ```

### 5.2 Request Configuration & Payloads

- **Bearer Authorization Header**
  ```ts
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  ```
- **Custom `token` Header** (`TokenContextProvider.isValidUser`)
  ```ts
  headers: { token: localStorage.getItem("token") }
  ```
- **Explicit JSON Content-Type Header** (`PostServices.changePassword`)
  ```ts
  "Content-Type": "application/json"
  ```
- **Binary `blob` Response Type** (`urlToFIle.ts`)
  ```ts
  await axios.get<Blob>(url, { responseType: "blob" });
  ```
- **`FormData` Multipart Payloads** (`PostServices.createPost`, `updatePost`, `createComment`, `updateComment`)
  ```ts
  const formData = new FormData();
  text && formData.append("body", text);
  file && formData.append("image", file);
  ```

### 5.3 Response & Error Handling

- **Typed Response Data Extraction**
  ```ts
  return postsRes.data;
  const user: User = res.data.data.user;
  ```
- **HTTP Status Inspection (`error.response.status`)**
  ```ts
  if (error.response && error.response.status == 401) {
    localStorage.removeItem("token");
    setTokenContext(false);
  }
  ```
- **Backend & Network Error Messages**
  ```ts
  re.response.data.message;
  error.message;
  ```

### 5.4 Consumed Backend Endpoints (`https://route-posts.routemisr.com`)

- `POST /users/signin` — authenticate user, returns token & message (`Signin.tsx`)
- `POST /users/signup` — register account (`Signup.tsx`)
- `GET /users/profile-data` — validate token & fetch `User` profile (`tokenContext.tsx`)
- `PATCH /users/change-password` — update password (`postService.ts`)
- `GET /posts` — list feed posts (`postService.ts`)
- `GET /users/:userId/posts` — list posts for user (`postService.ts`)
- `GET /posts/:postId` — fetch single post (`postService.ts`)
- `POST /posts` — create post with text/image `FormData` (`postService.ts`)
- `PUT /posts/:postId` — update post (`postService.ts`)
- `DELETE /posts/:postId` — delete post (`postService.ts`)
- `GET /posts/:postId/comments` — list post comments (`postService.ts`)
- `POST /posts/:postId/comments` — create comment `FormData` (`postService.ts`)
- `PUT /posts/:postId/comments/:commentId` — update comment (`postService.ts`)
- `DELETE /posts/:postId/comments/:commentId` — delete comment (`postService.ts`)

---

## 6. UI Component Library & Icons `[USED]`

> Installed Versions: `@heroui/react` `2.8.10`, `lucide-react` `1.88.0`
> Dependency Note: `framer-motion` `14.14.0` is installed in `package.json` as HeroUI's runtime animation dependency with zero direct imports in `src/`.

### 6.1 HeroUI Providers & Theme Plugin

- **`HeroUIProvider`** (root application wrapper in `App.tsx`)
- **`ToastProvider`** (`placement="top-center"` in `App.tsx`)
- **`heroui()` Tailwind Plugin** (`src/hero.ts`)
  ```ts
  import { heroui } from "@heroui/react";
  export default heroui();
  ```

### 6.2 HeroUI Imperative Toast API

- **`addToast`**
  - Options: `title`, `description`, `color` (`"success"`, `"danger"`)
  ```ts
  addToast({ title: "success", description: re.data.message, color: "success" });
  ```
- **`closeAll`** (dismisses active toasts on mount cleanup or before request)
  ```ts
  return () => closeAll();
  ```

### 6.3 HeroUI Components & Props

- **Navigation Bar**: `Navbar`, `NavbarBrand`, `NavbarContent` (`justify="center"` | `"end"`, `as="div"`), `NavbarItem`
- **Card & Divider**: `Card`, `CardHeader`, `CardBody`, `CardFooter`, `Divider`
- **Avatar**: `Avatar` (`src`, `name`, `size="sm"` | `"md"`, `isBordered`, `as="button"`, `color="secondary"`, `className`)
- **Button**: `Button` (`variant="light"` | `"solid"`, `color="primary"` | `"danger"` | `"default"`, `size="sm"`, `radius="lg"` | `"full"`, `isIconOnly`, `isLoading`, `isDisabled`, `startContent`, `onPress`, `type="submit"`, `aria-label`, `aria-pressed`)
- **Input**: `Input` (`label`, `labelPlacement="outside"` | `"outside-top"`, `placeholder`, `type`, `variant="bordered"`, `isRequired`, `isInvalid`, `errorMessage`, `validationBehavior="aria"`, `value`, `onValueChange`, `classNames`)
- **Textarea**: `Textarea` (`value`, `onValueChange`, `placeholder`, `minRows`, `maxRows`, `variant="flat"` | `"bordered"`, `isDisabled`, `classNames`)
- **Select**: `Select` & `SelectItem` (`key`, `label`, `placeholder`, `isRequired`, `isInvalid`, `errorMessage`, `validationBehavior="aria"`, `variant="bordered"`, `labelPlacement="outside-top"`, `classNames`)
- **Dropdown**: `Dropdown` (`placement="bottom-end"`), `DropdownTrigger`, `DropdownMenu` (`aria-label`, `variant="flat"`, `onAction`), `DropdownItem` (`key`, `color="danger"`, `startContent`, `onPress`)
- **Slot Styling (`classNames` Prop)**
  ```tsx
  classNames={{
    base: "flex-1",
    inputWrapper: "bg-gray-50 border-gray-200 hover:border-primary focus-within:border-primary shadow-none",
    input: "text-sm",
  }}
  ```

### 6.4 Lucide React Icons (`lucide-react`)

- **Used Icon Components**: `Bookmark`, `CalendarClock`, `CalendarDays`, `Camera`, `FileText`, `Globe`, `Heart`, `ImagePlus`, `LockKeyhole`, `Mail`, `MessageCircle`, `MoreHorizontal`, `Pencil`, `Send`, `Share2`, `ShieldCheck`, `Trash2`, `UserRound`, `Users`, `X`
- **Icon Props**: `size`, `className`, `fill`
  ```tsx
  <Heart size={19} fill={isLiked ? "currentColor" : "none"} />
  ```

---

## 7. Styling & Tailwind CSS v4 `[USED]`

> Installed Versions: `tailwindcss` `4.3.5`, `@tailwindcss/vite` `4.3.5`

### 7.1 CSS-First Directives (`src/index.css`)

- **Tailwind Entry Import**
  ```css
  @import "tailwindcss";
  ```
- **Plugin Loading (`@plugin`)**
  ```css
  @plugin './hero.ts';
  ```
- **External Class Scanning (`@source`)**
  ```css
  @source '../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}';
  ```
- **Custom Dark Variant (`@custom-variant`)**
  ```css
  @custom-variant dark (&:is(.dark *));
  ```
- **Theme Token Definition (`@theme`)**
  ```css
  @theme {
    --color-primary: #3971FF;
  }
  ```
- **Component Layer & `@apply`** (styles React Router active `<NavLink>`)
  ```css
  @layer components {
    .active {
      @apply text-primary font-bold bg-gray-200 border-1 border-primary;
    }
  }
  ```
- **Side-Effect Empty CSS Entry** (`src/App.css`, imported in `src/App.tsx`)

### 7.2 Utility Patterns Used in JSX

- **CSS Grid & Arbitrary Track Templates**
  ```tsx
  <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
  ```
- **Flexbox & Overflow Containment (`min-w-0`, `flex-1`, `shrink-0`)**
  ```tsx
  <div className="flex min-w-0 items-center gap-3">
  ```
- **Positioning & Z-Index Stacking** (`relative`, `absolute`, `inset-0`, `z-2`, `-translate-x-1/2`, `left-1/2`)
- **Viewport & Numeric Spacing/Sizing Scales** (`min-h-dvh`, `min-h-screen`, `max-w-7xl`, `max-w-3xl`, `max-w-120`, `max-h-137.5`, `-mt-12`)
- **Theme Color & Opacity Modifiers** (`bg-primary`, `text-primary`, `bg-primary/10`, `hover:bg-primary/90`, `bg-gray-50/50`, `bg-blue-50/60`)
- **Linear Gradient & Asymmetric Border Radii**
  ```tsx
  <div className="bg-linear-to-r from-blue-500 via-primary to-indigo-500" />
  <div className="rounded-tr-[80px] rounded-bl-[80px]" />
  ```
- **Typography & Wrapping Utilities** (`whitespace-pre-wrap`, `wrap-anywhere`, `wrap-break-word`, `truncate`, `capitalize`)
- **Responsive & State Variants** (`sm:`, `lg:`, `hover:`, `focus-within:`)

---

## 8. Browser & Web Platform APIs + HTML5 `[USED]`

### 8.1 Web Storage API

- **`localStorage` Token Persistence** (`getItem`, `setItem`, `removeItem`)
  ```ts
  localStorage.setItem("token", re.data.data.token);
  localStorage.getItem("token");
  localStorage.removeItem("token");
  ```

### 8.2 File, Binary & Object URL APIs

- **`FormData`** (`new FormData()`, `.append(name, value)`)
- **`Blob` & `File`**
  ```ts
  return new File([blob], filename, { type: blob.type });
  ```
- **`URL.createObjectURL` & `URL.revokeObjectURL`**
  ```ts
  const url = URL.createObjectURL(file);
  URL.revokeObjectURL(url);
  ```
- **`HTMLInputElement.files`** (`fileInputRef.current?.files[0]`)

### 8.3 DOM, Date & Diagnostics APIs

- **`document.getElementById`** (`document.getElementById("root")!`)
- **`Date` API** (`new Date()`, `.getFullYear()`, `.getMonth()`, `.getDate()`, `.toLocaleString("en-EG")`)
- **Global Diagnostics & Alerts** (`console.log`, `console.error`, `window.alert`)

### 8.4 HTML5 & Accessibility

- **Document Shell (`index.html`)**: `<!doctype html>`, `<html lang="en">`, `<meta charset="UTF-8" />`, `<meta name="viewport" ... />`, `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, `<script type="module" src="/src/main.tsx">`
- **Semantic Elements in JSX**: `<section>`, `<main>`, `<aside>`, `<form>`, `<label>`, `<input type="file" accept="image/*" hidden>`, `<img loading="lazy">`, `<h1>`–`<h4>`
- **ARIA Attributes**: `aria-label`, `aria-current="page"`, `aria-pressed`

---

## 9. Build, Tooling & Static Analysis `[USED]`

> Installed Versions: `vite` `8.3.8`, `@vitejs/plugin-react` `6.1.2`, `typescript` `6.0.3`, `eslint` `10.15.0`

### 9.1 Vite Configuration (`vite.config.ts`) & NPM Scripts

- **`defineConfig` & Plugins**
  ```ts
  export default defineConfig({
    plugins: [react(), tailwindcss()],
  });
  ```
- **NPM Scripts (`package.json`)**: `dev` (`vite`), `build` (`tsc -b && vite build`), `lint` (`eslint .`), `preview` (`vite preview`)

### 9.2 TypeScript Configuration (`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`)

- **Project References** (`tsconfig.json` -> `tsconfig.app.json`, `tsconfig.node.json`)
- **Module & Bundler Options**: `tsBuildInfoFile`, `include`, `target: "es2023"`, `lib: ["ES2023", "DOM"]`, `module: "esnext"` (app) / `"nodenext"` (node), `moduleResolution: "bundler"`, `allowImportingTsExtensions`, `verbatimModuleSyntax`, `moduleDetection: "force"`, `noEmit`, `jsx: "react-jsx"`, `allowArbitraryExtensions`, `skipLibCheck`, `types: ["vite/client"]` / `["node"]`
- **Compiler Checks**: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `noFallthroughCasesInSwitch`

### 9.3 ESLint Flat Config (`eslint.config.js`)

- **`defineConfig` & `globalIgnores`** (`eslint/config`)
  ```js
  export default defineConfig([
    globalIgnores(["dist"]),
    {
      files: ["**/*.{ts,tsx}"],
      extends: [
        js.configs.recommended,
        tseslint.configs.recommended,
        reactHooks.configs.flat.recommended,
        reactRefresh.configs.vite,
      ],
      languageOptions: { globals: globals.browser },
    },
  ]);
  ```

---

## 10. Architectural & Design Patterns `[USED]`

- **Feature-Layered Directory Architecture**: `pages/`, `components/`, `layouts/`, `protectedRoutes/`, `routes/`, `contexts/`, `services/`, `schemas/`, `interfaces/`, `helpers/`, `assets/`
- **Layout Wrapper Pattern**: `GuestLayout` (`Nav` + `Outlet`) and `LogLayout` (split auth branding shell + `Outlet`)
- **Route Guard Pattern**: `ProtectedRoutes` and `GuestRoutes` conditionally render `children` or `<Navigate>` based on `tokenContext`
- **Context Provider Pattern**: `TokenContextProvider` centralizes `useTokenContext` boolean, `user` profile state, token verification, and `signout`
- **Service Layer Singleton Pattern**: `PostServices` class instantiated once as `PostService` in `src/services/postService.ts`
- **Dual-Mode Create/Edit Composer Pattern**:
  - `PostComposer` switches between create and edit via optional `theLastPreview`, `theLastText`, `onClose`, and injected `createPost` callback
  - `CommentComposer` switches between create and edit via optional `lastText`, `onClose`, and injected `onSubmit` callback
- **Lifting State & Refresh Callback Pattern**: `Feeds`, `PostDetails`, and `Profile` pass `getSetPosts` / `getSetComments` / `onPostCreated` callbacks down to `PostCard`, `PostComposer`, and `CommentComposer`
- **Declarative Schema-First Validation**: `signinSchema.ts` and `signupSchema.ts` isolate validation rules and static type inference (`zod.infer`) from UI form components
- **Object URL Lifecycle Cleanup**: `PostComposer` pairs `URL.createObjectURL(file)` with `URL.revokeObjectURL(url)` in a `useEffect` cleanup

---

## 11. Cross-Technology Integration Mechanisms `[USED]`

- **React Hook Form + Zod + HeroUI** (`Signin.tsx`, `Signup.tsx`)
  - `zodResolver(schema)` connects Zod validation to `useForm`
  - `{...register("field")}` binds HeroUI `<Input>` / `<Select>` with `validationBehavior="aria"`, `isInvalid`, and `errorMessage`
- **React Router + Token Context Guards** (`routes.tsx`, `ProtectedRoutes.tsx`, `GuestRoutes.tsx`)
  - Layout route elements are wrapped in guard components consuming `useContext(tokenContext)`
- **React Router `<NavLink>` + Tailwind CSS `@layer components`** (`Nav.tsx`, `index.css`)
  - `<NavLink>` active class `.active` receives `@apply text-primary font-bold bg-gray-200 border-1 border-primary`
- **Vite + Tailwind CSS v4 + HeroUI** (`vite.config.ts`, `index.css`, `hero.ts`)
  - `@tailwindcss/vite` compiles `index.css`, evaluating `@plugin './hero.ts'` (`heroui()`) and scanning `@heroui/theme/dist` via `@source`
- **HeroUI `ToastProvider` + Axios / Auth Lifecycle** (`App.tsx`, `tokenContext.tsx`, `Signin.tsx`, `Signup.tsx`)
  - Root `<ToastProvider placement="top-center" />` renders notifications triggered imperatively by `addToast` and dismissed by `closeAll`
- **Axios + `localStorage` + `TokenContextProvider` Lifecycle** (`Signin.tsx`, `tokenContext.tsx`, `postService.ts`)
  - `Signin` saves token to `localStorage` and calls `setTokenContext(true)` -> triggers `useEffect` in `TokenContextProvider` -> calls `/users/profile-data` -> populates `user` or clears token on `401`; `PostService` reads `localStorage.getItem("token")` per request
- **Hidden `<input type="file">` + `useRef` + Object URL + `FormData` + Axios** (`PostComposer.tsx`, `postService.ts`)
  - Button `onPress` triggers `fileInputRef.current?.click()` -> `onChange` stores `File` -> `useEffect` creates preview URL -> submit appends `File` to `FormData` -> `axios.post`/`axios.put` sends multipart payload
