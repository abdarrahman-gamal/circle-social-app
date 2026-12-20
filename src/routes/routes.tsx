// import { createBrowserRouter } from "react-router-dom";
import { createHashRouter } from "react-router-dom";
import Signin from "../pages/Signin";
import Signup from "../pages/Signup";
import LogLayout from "../layouts/LogLayout";
import Feeds from "../pages/Feeds";
import ProtectedRoutes from "../protectedRoutes/ProtectedRoutes";
import Profile from "../pages/Profile";
import GuestLayout from "../layouts/GuestLayout";
import GuestRoutes from "../protectedRoutes/GuestRoutes";
import PostDetails from "../pages/PostDetails";
import NotFound from "../pages/NotFound";

// export const router = createBrowserRouter([
export const router = createHashRouter([
  {
    path: "/",
    element: (
      <ProtectedRoutes>
        <GuestLayout />
      </ProtectedRoutes>
    ),
    children: [
      { index: true, element: <Feeds /> },
      { path: "/profile", element: <Profile /> },
      { path: "/post/:postId", element: <PostDetails /> },
    ],
  },
  {
    path: "/auth",
    element: (
      <GuestRoutes>
        <LogLayout />
      </GuestRoutes>
    ),
    children: [
      { path: "signin", element: <Signin /> },
      { path: "signup", element: <Signup /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
