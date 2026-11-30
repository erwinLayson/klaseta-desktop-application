import { createContext, useEffect, useState, type ReactNode } from "react"

import type{User} from "../types/user.types"
import { api } from "../../../utils/api/fetchData"

type UserContext = {
    user: User | null,
    setUser: React.Dispatch<React.SetStateAction<User | null>>
    loading: boolean
}

export const userContext = createContext<UserContext>({
    user: null,
    setUser: () => {},
    loading: false
})


type Provider = {
    children: ReactNode
}

export function UserProvider({children} : Provider) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    const fetchUser = async () => {
        setLoading(true);
        try {
            const response = await api.get('auth/users/me');
            const data = response.data;
            setUser(data.payload ?? null);
        }catch(error) {
            setUser(null)
        }finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])    

    return <userContext.Provider value={{user, setUser, loading}}>
        {children}
    </userContext.Provider>
}