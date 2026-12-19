export const styles = {
    page: { maxWidth: 640, margin: '0 auto', padding: 24, fontFamily: 'system-ui, sans-serif' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    title: { fontSize: 24, margin: 0 },
    nav: { display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 },
    linkButton: { background: 'none', border: 'none', padding: 0, color: 'inherit', textDecoration: 'underline', cursor: 'pointer', fontSize: 14 },

    form: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 },
    input: { padding: '8px 12px', border: '1px solid #ccc', borderRadius: 6, fontSize: 14 },
    button: { padding: '8px 12px', border: 'none', borderRadius: 6, background: '#000', color: '#fff', cursor: 'pointer', fontSize: 14 },
    smallButton: { padding: '4px 8px', border: '1px solid #ccc', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 13 },

    list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 },
    card: { display: 'flex', alignItems: 'center', gap: 12, border: '1px solid #ccc', borderRadius: 8, padding: '12px 16px', background: '#fafafa' },
    field: { margin: '2px 0' },
    label: { fontWeight: 600 },
    done: { textDecoration: 'line-through', color: '#999' },
    muted: { color: '#999' },
    error: { color: 'red' },
};
