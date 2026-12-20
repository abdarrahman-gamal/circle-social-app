# Circle — XMind Cross-Links & Visual Layout Guide

## 1. Import & Visual Setup

1. Open XMind.
2. Select `File > Import > Markdown`.
3. Select `03_XMIND_MIND_MAP.md`.
4. Inspect the imported hierarchy.
5. Choose a vertical layout such as `Org Chart (Down)` or `Tree Chart`, if available in your XMind version.
6. Adjust branch styles, colors, and spacing for readability.

### Multi-Sheet & Visual Notes

- Markdown import places all `## Sheet ...` headings into a single XMind sheet tree by default; create separate sheets in XMind and move `Sheet 2`–`Sheet 9` branches manually if you want multi-tab sheets.
- Available visual styling options vary by XMind version; check the Format/Style panel for options such as:
  - `Organic`
  - `Tapered Line`
  - `Colored Branches`
- Keep topic labels short and prefer downward tree expansion to avoid wide horizontal scrolling.

---

## 2. Cross-Links

> Note: This table is a manual reference guide for creating Relationship links inside XMind (`Insert > Relationship`). It does not indicate pre-built links inside the Markdown file.

| Source | Label | Target | Relationship |
|---|---|---|---|
| React Hook Form (`useForm`) | validates via | Zod (`signInSchema`, `signUpSchema`) | `@hookform/resolvers/zod` (`zodResolver`) executes schema validation on submit |
| React Hook Form (`register`) | binds fields to | HeroUI (`Input`, `Select`) | Prop spreading connects field refs/handlers alongside `validationBehavior="aria"` and `isInvalid`/`errorMessage` |
| Zod Schemas | infer static types for | TypeScript (`SignInData`) | `zod.infer<typeof signInSchema>` derives form handler input types |
| Zod Schemas | enforce patterns with | Regular Expressions | `.regex()` applies anchored/lookahead patterns for name, email, gender, and password |
| Zod (`signUpSchema`) | validates age via | `Date` API (`isAtLeast18`) | Field `.refine()` calls `isAtLeast18()` date arithmetic |
| React Router DOM (`ProtectedRoutes`, `GuestRoutes`) | guards routes via | React Context (`tokenContext`) | Route wrappers read `useTokenContext` to render `<Outlet />` or `<Navigate />` |
| React Router DOM (`<NavLink>`) | styled on active route by | Tailwind CSS v4 (`@layer components`) | `.active` rule applies primary highlight tokens to active nav links |
| Tailwind CSS v4 (`index.css`) | loads theme plugin from | HeroUI (`hero.ts`) | `@plugin './hero.ts'` and `@source` integrate HeroUI theme tokens and utility classes |
| Vite (`vite.config.ts`) | processes CSS via | Tailwind CSS v4 (`@tailwindcss/vite`) | `tailwindcss()` Vite plugin compiles CSS-first `@theme` and `@layer` directives |
| `TokenContextProvider` | verifies session via | Axios (`GET /users/profile-data`) | `useEffect` fetches user profile and clears auth state on HTTP `401` |
| `TokenContextProvider` & `Signin` | persist JWT in | Web Storage (`localStorage`) | Reads, stores, and removes `"token"` across login, reload, `401`, and `signout` |
| Axios Auth & Context Flows | trigger alerts via | HeroUI Toast (`addToast`, `closeAll`) | Imperative toast calls render feedback inside root `<ToastProvider />` |
| `PostComposer` | manages upload preview via | `useRef` File Input & Object URL API | Hidden `<input type="file">` captures `File`; `URL.createObjectURL`/`revokeObjectURL` manage preview lifecycle |
| `PostServices` | sends multipart requests via | `FormData` & Axios | Appends `body`, `image`, and `content` into `FormData` with `Bearer` token headers |
| `urlToFile` Helper | converts image URLs via | Axios (`Blob`) & `File` API | Fetches `responseType: "blob"` and constructs `new File([blob], ...)` |
| `PostServices` | types responses with | TypeScript Interfaces | `PostsApiResponse`, `PostApiResponse`, `CommentsApiResponse`, and `CommentsCreatedApiResponse` type API calls |
