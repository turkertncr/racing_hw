import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import {useAuth} from "../context/AuthContext.jsx";
import { styles } from '../styles';

export default function RegisterPage() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    async function handleRegister(e) {
        e.preventDefault();
        setError('');
        try {
            const { data } = await api.post('/auth/register', { email, password })
            login(data.token);
        } catch (err) {
            setError(err.response?.data?.error || 'Register fail');
        }
    }

    return (
        <div style={{ ...styles.page, maxWidth: 360 }}>
            <h1 style={{ ...styles.title, marginBottom: 24 }}>Register</h1>
            <form onSubmit={handleRegister} style={styles.form}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
                {error && <p style={styles.error}>{error}</p>}
                <button type="submit" style={styles.button}>Register</button>
            </form>
            <p style={{ fontSize: 14 }}>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    );
}
