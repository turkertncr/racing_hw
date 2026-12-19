import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { styles } from '../styles';

export default function LogPage() {

    const LIMIT = 20;
    const [logs, setLogs] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        setError('');
        api.get('/logs', {params: {page, limit: LIMIT}})
            .then(({ data }) => {
                setLogs(data.logs ?? []);
                setTotal(data.total ?? 0);
            })
            .catch((err) => setError(err.response?.data?.error || err.message))
            .finally(() => setLoading(false));
    }, [page]);

    const totalPages = Math.max(Math.ceil(total / LIMIT), 1);

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <h1 style={styles.title}>Logs</h1>
                <div style={styles.nav}>
                    <Link to="/" style={styles.linkButton}>← Home</Link>
                </div>
            </header>

            {loading && <p>Loading...</p>}
            {error && <p style={styles.error}>{error}</p>}
            {!loading && !error && logs.length === 0 && <p style={styles.muted}>No log found.</p>}

            <ul style={styles.list}>
                {logs.map((log) => (
                    <li key={log.id} style={{ ...styles.card, display: 'block' }}>
                        <p style={styles.field}><span style={styles.label}>{log.action}</span> · {log.email}</p>
                        <p style={{ ...styles.field, ...styles.muted, fontSize: 12 }}>
                            #{log.id} · {new Date(log.created_at).toLocaleString()}
                        </p>
                    </li>
                ))}
            </ul>

            <div style={{ ...styles.nav, justifyContent: 'center' }}>
                <button disabled={page === 1 || loading} onClick={() => setPage(page - 1)} style={styles.smallButton}>Prev</button>
                <span>{page} / {totalPages}</span>
                <button disabled={page >= totalPages || loading} onClick={() => setPage(page + 1)} style={styles.smallButton}>Next</button>
            </div>
        </div>
    );
}
