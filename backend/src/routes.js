const authService = require('./services/auth');
const todoService = require('./services/todo');
const logService = require('./services/log');
const { requireAuth, requireAdmin } = require('./middleware');
const router = require('express').Router();

const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

router.post('/auth/register', asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    res.status(201).json(await authService.register({ email, password }));
}));

router.post('/auth/login', asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    res.json(await authService.login({ email, password }));
}));

router.get('/items', requireAuth, asyncHandler(async (req, res) => {
    res.json(await todoService.listItems(req.user.id));
}));

router.post('/items', requireAuth, asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    res.status(201).json(await todoService.addItem(req.user.id, { title, description }));
}));

router.patch('/items/:id', requireAuth, asyncHandler(async (req, res) => {
    const { title, description, completed } = req.body;
    res.json(await todoService.updateItem(req.user.id, req.params.id, { title, description, completed }));
}));

router.delete('/items/:id', requireAuth, asyncHandler(async (req, res) => {
    await todoService.deleteItem(req.user.id, req.params.id);
    res.status(204).end();
}));

router.get('/logs', requireAuth, requireAdmin, asyncHandler(async (req, res) => {
    const { page, limit } = req.query;
    res.json(await logService.getAll(page, limit));
}));

module.exports = router;
