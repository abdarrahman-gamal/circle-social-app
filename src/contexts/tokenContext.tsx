import { addToast } from "@heroui/react";
import axios from "axios";
import { createContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { User } from "../interfaces/user";

type tokenContextProps = {
    children: ReactNode
}

export const tokenContext = createContext<{
    useTokenContext: boolean,
    setTokenContext: Dispatch<SetStateAction<boolean>>,
    user: User | undefined
    signout: () => void
}>({
    useTokenContext: false,
    setTokenContext: () => { },
    user: undefined,
    signout: () => { }
})

export default function TokenContextProvider({ children }: tokenContextProps) {
    const [useTokenContext, setTokenContext] = useState(!!localStorage.getItem('token'))
    const [user, setUser] = useState<User | undefined>()

    useEffect(() => {
        localStorage.getItem('token') && isValidUser()
    }, [useTokenContext])

    function isValidUser() {
        axios.get("https://route-posts.routemisr.com/users/profile-data", {
            headers: {
                token: localStorage.getItem('token')
            }
        })
            .then((res) => {
                const user: User = res.data.data.user
                setUser(user)
            })
            .catch((error) => {
                if (error.response && error.response.status == 401) {
                    localStorage.removeItem('token')
                    setTokenContext(false)
                } else (
                    addToast({
                        title: "error",
                        description: error.message,
                        color: "danger"
                    })
                )
            }).finally()
    }
    function signout() {
        localStorage.removeItem("token")
        setTokenContext(false)
        setUser(undefined)
    }
    return <tokenContext.Provider value={{ useTokenContext, setTokenContext, user, signout }}>
        {children}
    </tokenContext.Provider>
}