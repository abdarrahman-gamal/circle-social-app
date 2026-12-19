import { useContext, type ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { tokenContext } from "../contexts/tokenContext"

type guestRoutes = { children: ReactNode }
export default function GuestRoutes({ children }: guestRoutes) {
    const { useTokenContext } = useContext(tokenContext)
    return useTokenContext ? <Navigate to='/' /> : children
}
