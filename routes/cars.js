import express from 'express';
import Car from '../models/Car.js';
import { ok, created, badRequest, notFound } from '../utils/responses.js';

const router = express.Router();

// POST request :- Add a new car
router.post('/', async (req, res, next) => {
  try {
    const { brand, model, dailyRate, available } = req.body;
    if (!brand || !model || dailyRate == null) {
      return badRequest(res, 'brand, model, and dailyRate are required');
    }
    const car = await Car.create({ brand, model, dailyRate, available });
    return created(res, car, 'Car created');
  } catch (e) { next(e); }
});

// GET request :- List cars with pagination and optional availability filter
router.get('/', async (req, res, next) => {
  try {
    const { available, page = 1, limit = 5 } = req.query;

    const filter = {};
    if (available === 'true') filter.available = true;
    if (available === 'false') filter.available = false;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const cars = await Car.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Car.countDocuments(filter);

    return ok(res, {
      cars,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (e) {
    next(e);
  }
});


export default router;
