
const { query } = require('../db');

async function record(client, { userId, itemId, action, details }) {
    await client.query(
        'INSERT INTO logs (user_id, item_id, action, details) VALUES ($1, $2, $3, $4)',
        [userId, itemId, action, details ?? null]
    );
}

async function getAll() {
    const {rows} = await query(
        `SELECT l.id, l.action, l.item_id, l.details, l.created_at, u.email
         FROM logs l
                  JOIN users u ON u.id = l.user_id
         ORDER BY l.created_at DESC`
    );
    return rows;
}

module.exports = { record, getAll };