import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { styles } from '../styles';

export default function HomePage() {
    const { user, logout } = useAuth();
    const [items, setItems] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/items')
            .then(({ data }) => setItems(data))
            .catch((err) => setError(err.response?.data?.error || err.message))
            .finally(() => setLoading(false));
    }, []);

    async function handleAdd(e) {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            const { data } = await api.post('/items', { title, description });
            setItems([data, ...items]);
            setTitle('');
            setDescription('');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    }

    async function update(id, changes) {
        try {
            const { data } = await api.patch(`/items/${id}`, changes);
            setItems(items.map((it) => (it.id === id ? data : it)));
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    }

    async function handleDelete(id) {
        try {
            await api.delete(`/items/${id}`);
            setItems(items.filter((it) => it.id !== id));
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    }

    function startEdit(item) {
        setEditingId(item.id);
        setEditTitle(item.title);
    }

    async function saveEdit(id) {
        if (!editTitle.trim()) return;
        await update(id, { title: editTitle });
        setEditingId(null);
    }

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <h1 style={styles.title}>Todos</h1>
                <div style={styles.nav}>
                    <span>{user.email}</span>
                    {user.role === 'admin' && <Link to="/admin/logs" style={styles.linkButton}>Logs</Link>}
                    <button onClick={logout} style={styles.linkButton}>Log out</button>
                </div>
            </header>

            <form onSubmit={handleAdd} style={styles.form}>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="New TODO"
                    style={styles.input}
                />
                <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description (optional)"
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>Add</button>
            </form>

            {loading && <p>Loading...</p>}
            {error && <p style={styles.error}>{error}</p>}
            {!loading && items.length === 0 && <p style={styles.muted}>No todo found.</p>}

            <ul style={styles.list}>
                {items.map((item) => (
                    <li key={item.id} style={styles.card}>
                        <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => update(item.id, { completed: !item.completed })}
                        />

                        <div style={{ flex: 1 }}>
                            {editingId === item.id ? (
                                <input
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(item.id)}
                                    style={{ ...styles.input, width: '100%', boxSizing: 'border-box' }}
                                    autoFocus
                                />
                            ) : (
                                <>
                                    <p style={styles.field}>
                                        <span style={styles.label}>Title: </span>
                                        <span style={item.completed ? styles.done : undefined}>{item.title}</span>
                                    </p>
                                    <p style={styles.field}>
                                        <span style={styles.label}>Description: </span>
                                        <span style={{ color: '#555' }}>{item.description || '—'}</span>
                                    </p>
                                </>
                            )}
                        </div>

                        {editingId === item.id ? (
                            <>
                                <button onClick={() => saveEdit(item.id)} style={styles.smallButton}>Save</button>
                                <button onClick={() => setEditingId(null)} style={styles.smallButton}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => startEdit(item)} style={styles.smallButton}>Edit</button>
                                <button onClick={() => handleDelete(item.id)} style={styles.smallButton}>Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
