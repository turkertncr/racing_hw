
const { query } = require('../db');

async function record(client, { userId, itemId, action, details }) {
    await client.query(
        'INSERT INTO logs (user_id, item_id, action, details) VALUES ($1, $2, $3, $4)',
        [userId, itemId, action, details ?? null]
    );
}

async function getAll(page = 1, limit = 20) {
    const safeLimit = Math.min(Math.max(parseInt(limit) || 20, 1), 100);
    const safePage  = Math.max(parseInt(page) || 1, 1);
    const offset    = (safePage - 1) * safeLimit;

    const [logsResult, countResult] = await Promise.all([
        query(
            `SELECT l.id, l.action, l.item_id, l.details, l.created_at, u.email
       FROM logs l
       JOIN users u ON u.id = l.user_id
       ORDER BY l.created_at DESC, l.id DESC
       LIMIT $1 OFFSET $2`,
            [safeLimit, offset]
        ),
        query('SELECT COUNT(*)::int AS total FROM logs'),
    ]);

    return {
        logs: logsResult.rows,
        total: countResult.rows[0].total,
        page: safePage,
        limit: safeLimit,
    };
}

module.exports = { record, getAll };