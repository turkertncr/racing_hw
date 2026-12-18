const { query, withTransaction } = require('../db');
const AppError = require('../util');
const logService = require('./log');

const COLUMNS = `id, user_id, title, description, (completed = B'1') AS completed, created_at, updated_at`;

async function addItem(userId, { title, description }) {
    return withTransaction(async (client) => {
        const { rows } = await client.query(
            `INSERT INTO items (user_id, title, description) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
            [userId, title, description]
        );
        await logService.record(client, { userId, itemId: rows[0].id, action: 'create', details: { after: rows[0] } });
        return rows[0];
    });
}

async function listItems(userId) {
    const { rows } = await query(
        `SELECT ${COLUMNS} FROM items WHERE user_id = $1 ORDER BY created_at DESC`,
        [userId]
    );
    return rows;
}

async function updateItem(userId, itemId, { title, description, completed }) {
    return withTransaction(async (client) => {
        const { rows } = await client.query(
            `UPDATE items
       SET title       = COALESCE($1, title),
           description = COALESCE($2, description),
           completed   = COALESCE($3::boolean::int::bit(1), completed),
           updated_at  = now()
       WHERE user_id = $4 AND id = $5
       RETURNING ${COLUMNS}`,
            [title ?? null, description ?? null, completed ?? null, userId, itemId]
        );
        if (rows.length === 0) throw new AppError(404, 'Item not found');
        await logService.record(client, { userId, itemId, action: 'update', details: { after: rows[0] } });
        return rows[0];
    });
}

async function deleteItem(userId, itemId) {
    return withTransaction(async (client) => {
        const { rows } = await client.query(
            `DELETE FROM items WHERE user_id = $1 AND id = $2 RETURNING ${COLUMNS}`,
            [userId, itemId]
        );
        if (rows.length === 0) throw new AppError(404, 'Item not found');
        await logService.record(client, { userId, itemId: null, action: 'delete', details: { before: rows[0] } });
    });
}

module.exports = { addItem, listItems, updateItem, deleteItem };
