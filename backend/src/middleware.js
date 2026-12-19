
const jwt = require("jsonwebtoken")

function requireAuth(req, res, next) {
    const header = req.headers.authorization;
    const token = header?.startsWith('Bearer ') && header.slice(7);
    if (!token) return res.status(401).json({ error: '' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.id, role: payload.role };
        next();
    } catch {
        return res.status(401).json({ error: '' });
    }
}

function requireAdmin(req, res, next) {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: '' });
    }
    next();
}

function errorHandler(err, req, res, next) {
    if (err.status && err.status < 500) {
        return res.status(err.status).json({ error: err.message });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON' });
    }

    if (err.code === '23505') {
        return res.status(409).json({ error: 'This record is already active' });
    }
    if (err.code === '22P02') {
        return res.status(400).json({ error: 'Invalid parameter' });
    }
    if (err.code === '23514') {
        return res.status(400).json({ error: 'Invalid data' });
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
}

module.exports = { requireAuth, requireAdmin, errorHandler };