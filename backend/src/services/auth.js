const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { query } = require('../db');

async function register({ email, password }) {
    if (!email || !password) throw Object.assign(new Error('Email and password required'), { status: 400 });

    const hashed = await bcrypt.hash(password, 10);
    try {
        const { rows } = await query(
            'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
            [email.toLowerCase(), hashed, 'user']
        );
        const user = rows[0];
        return { token: signToken(user), user };
    } catch (err) {
        if (err.code === '23505') {
            throw Object.assign(new Error('This email already in use'), { status: 409 });
        }
        throw err;
    }
}

async function login({ email, password }) {
    const { rows } = await query(
        "select id, email, password_hash, role from users where email = $1",
        [email.toLowerCase()]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        throw Object.assign(new Error('Invalid password or email'), { status: 401 });
    }

    return { token: signToken(user), user: { id: user.id, email: user.email, role: user.role } }
}

function signToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
}

module.exports = { register, login }