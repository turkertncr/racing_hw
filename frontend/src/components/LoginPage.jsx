import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from "../api.js";
import { styles } from '../styles';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    async function handleLogin(e) {
        e.preventDefault();
        setError('');
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data.token);
        } catch (err) {
            setError(err.response?.data?.error || 'Login unsuccessful');
        }
    }

    return (
        <div style={{ ...styles.page, maxWidth: 360 }}>
            <h1 style={{ ...styles.title, marginBottom: 24 }}>Login</h1>
            <form onSubmit={handleLogin} style={styles.form}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
                {error && <p style={styles.error}>{error}</p>}
                <button type="submit" style={styles.button}>Login</button>
            </form>
            <p style={{ fontSize: 14 }}>Don't have an account? <Link to="/register">Register</Link></p>
        </div>
    );
}
