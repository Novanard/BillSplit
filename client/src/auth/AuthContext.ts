import { createContext, useContext } from "react";

export type User = { id: number; name: string; email: string };
export type Credentials = { name?: string; email: string; password: string };
export type Session = { token: string; user: User };

export const AuthContext = createContext<{
    session: Session | null;
    restoring: boolean;
    authenticate: (mode: "login" | "register", credentials: Credentials) => Promise<void>;
    logout: () => void;
} | null>(null);

export function useAuth() {
    const auth = useContext(AuthContext);
    if (!auth) throw new Error("AuthProvider is missing.");
    return auth;
}
