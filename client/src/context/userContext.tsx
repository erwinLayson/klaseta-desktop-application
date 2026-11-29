import { createContext, useState, type ReactNode } from "react"

import type{User} from "../types/user.types"

type UserContext = {
    user: User | null,
    setUser: React.Dispatch<React.SetStateAction<User | null>>
}

export const userContext = createContext<UserContext>({
    user: null,
    setUser: () => {}
})


type Provider = {
    children: ReactNode
}

export function UserProvider({children} : Provider) {
    const [user, setUser] = useState<User | null>(null)

    return <userContext.Provider value={{user, setUser}}>
        {children}
    </userContext.Provider>
}