# Circle — Full-Cycle Social Media SPA

A production-structured React and TypeScript social networking web application featuring JWT-based authentication, protected nested routing, schema-driven validation, multipart media publishing, and full CRUD workflows for posts and comments.

---

## Visual Preview


| click on Preview to see the app 👇 |
|---|
| ![Auth Preview](./docs/preview.gif) |
|---|

---

## Engineering Highlights

### 1. Resilient Auth & Session Lifecycle
- **Challenge:** Keep client routing synchronized with persisted JWT sessions and recover cleanly from expired credentials without stale UI state.
- **Implementation:** `TokenContextProvider` initializes auth state from `localStorage`, hydrates the authenticated `User` profile via `GET /users/profile-data` inside a dependency-tracked `useEffect`, clears invalid tokens automatically on HTTP `401`, and exposes `signout` across the component tree.
- **Routing Integration:** `ProtectedRoutes` and `GuestRoutes` wrap layout routes inside React Router's `createBrowserRouter` to prevent unauthenticated access to core feeds or re-entry into `/auth/*` while signed in.

### 2. Schema-Driven Form Validation & Type Safety
- **Challenge:** Eliminate runtime form mismatches and duplicate validation logic between UI inputs and TypeScript types.
- **Implementation:** Declarative `zod` schemas (`signInSchema`, `signUpSchema`) enforce regex constraints (email format, alpha-space names, gender options, strong password lookaheads), custom age verification (`isAtLeast18`), and cross-field password confirmation (`.refine` targeting `rePassword`).
- **Integration:** `@hookform/resolvers/zod` connects schemas directly to `react-hook-form` (`useForm`), deriving submission payload types via `zod.infer` and forwarding validation errors into HeroUI `Input` and `Select` components (`validationBehavior="aria"`).

### 3. Dual-Mode Composers & Memory-Safe Media Previews
- **Challenge:** Support both creation and inline editing of posts/comments while handling client-side image previews without leaking object URLs.
- **Implementation:** `PostComposer` and `CommentComposer` operate in dual Create/Edit modes driven by optional initial-content props (`theLastText`, `theLastPreview`, `lastText`) and injected submission callbacks.
- **Browser API Hygiene:** Hidden `<input type="file">` triggers via `useRef`, `URL.createObjectURL` generates instant image previews, and a `useEffect` cleanup calls `URL.revokeObjectURL` whenever the selected file changes or unmounts.

### 4. Encapsulated Service Layer & Multipart Payloads
- **Challenge:** Centralize REST communication for mixed JSON and `FormData` endpoints with consistent authorization headers.
- **Implementation:** `PostServices` (exported as the `PostService` singleton) isolates post, comment, and password endpoints using typed Axios requests (`PostsApiResponse`, `PostApiResponse`, `CommentsApiResponse`), `Bearer` token headers, and conditional `FormData` assembly for text + image uploads.

### 5. CSS-First Design System Integration
- **Implementation:** Combines Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` custom `--color-primary`, `@layer components` `.active` NavLink styling) with `@heroui/react` (`HeroUIProvider`, `ToastProvider`, `@plugin './hero.ts'`) and `lucide-react` iconography.

---

## Project Architecture

```text
src/
├── assets/             # Static visual assets (background & branding)
├── components/         # Reusable UI modules (PostCard, PostComposer, CommentCard, CommentComposer, Nav, MoreActions)
├── contexts/           # Global auth/user session provider (tokenContext.tsx)
├── helpers/            # Pure utilities (18+ age check, en-EG date formatting, Blob-to-File helper)
├── interfaces/         # Domain & API response TypeScript contracts (User, Post, Comment, Pagination)
├── layouts/            # Nested route shells (GuestLayout with Nav, LogLayout split-screen auth)
├── pages/              # Route views (Feeds, PostDetails, Profile, Signin, Signup)
├── protectedRoutes/    # Route access guards (ProtectedRoutes, GuestRoutes)
├── routes/             # Data router definition (createBrowserRouter)
├── schemas/            # Zod validation schemas (signinSchema, signupSchema)
├── services/           # API client singleton (PostServices)
├── App.tsx             # Root providers (TokenContextProvider, HeroUIProvider, ToastProvider, RouterProvider)
├── hero.ts             # HeroUI Tailwind v4 plugin entry
├── index.css           # Tailwind v4 @theme, @plugin, @source, and @layer rules
└── main.tsx            # React 19 createRoot mount
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Core** | React 19.3, React DOM 19.3, TypeScript 6.0 |
| **Routing** | React Router DOM 7.18 (`createBrowserRouter`, `Outlet`, `Navigate`) |
| **Forms & Validation** | React Hook Form 7.92, Zod 4.6, `@hookform/resolvers` 7.0 |
| **HTTP Client** | Axios 1.21 (`JSON` & `FormData` requests, typed responses) |
| **UI & Icons** | HeroUI (`@heroui/react` 2.8), Lucide React 1.88, Framer Motion 14.14 (HeroUI peer) |
| **Styling** | Tailwind CSS 4.3 (`@tailwindcss/vite`, CSS-first `@theme`) |
| **Build & Quality** | Vite 8.3, `@vitejs/plugin-react`, ESLint 10.15 (Flat Config) |

---

## Consumed Backend Endpoints

Integrated against `https://route-posts.routemisr.com`:

- **Auth & Account:** `POST /users/signin`, `POST /users/signup`, `GET /users/profile-data`, `PATCH /users/change-password`
- **Posts:** `GET /posts`, `GET /users/:userId/posts`, `GET /posts/:postId`, `POST /posts`, `PUT /posts/:postId`, `DELETE /posts/:postId`
- **Comments:** `GET /posts/:postId/comments`, `POST /posts/:postId/comments`, `PUT /posts/:postId/comments/:commentId`, `DELETE /posts/:postId/comments/:commentId`

---

## Getting Started

### Prerequisites
- Node.js 18+ and `npm`

### Local Setup

```bash
git clone https://github.com/abdarrahman-gamal/circle-social-app.git
cd circle-social-app
npm install
npm run dev
```

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the built production bundle locally |
