import { useContext, type ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { tokenContext } from "../contexts/tokenContext"

type protectedRoutesProps = { children: ReactNode }
export default function ProtectedRoutes({ children }: protectedRoutesProps) {
    const { useTokenContext } = useContext(tokenContext)
    return useTokenContext ? children : <Navigate to={"/auth/signin"}/>
}
