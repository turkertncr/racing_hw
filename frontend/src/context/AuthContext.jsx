import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function readUser() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.exp * 1000 < Date.now()) {
            localStorage.removeItem('token');
            return null;
        }
        return { id: payload.id, email: payload.email, role: payload.role };
    } catch {
        localStorage.removeItem('token');
        return null;
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(readUser);

    const login = (token) => {
        localStorage.setItem('token', token);
        setUser(readUser());
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);