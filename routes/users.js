import express from 'express';
import User from '../models/User.js';
import Rental from '../models/Rental.js';
import { ok, created, badRequest, notFound } from '../utils/responses.js';

const router = express.Router();

// POST request :- Add a new user
router.post('/', async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return badRequest(res, 'name and email are required');
    const user = await User.create({ name, email });
    return created(res, user, 'User created');
  } catch (e) {
    if (e.code === 11000) return badRequest(res, 'email already exists');
    next(e);
  }
});

// GET request :- List users with pagination and optional search
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, q } = req.query;

    const filter = {};
    if (q && q.trim()) {
      const rx = new RegExp(q.trim(), 'i');
      filter.$or = [{ name: rx }, { email: rx }];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      User.countDocuments(filter)
    ]);

    return ok(res, {
      users,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit))
    });
  } catch (e) { next(e); }
});


export default router;
