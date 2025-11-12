import express from 'express';
import Car from '../models/Car.js';
import Rental from '../models/Rental.js';
import { ok, created, badRequest, notFound } from '../utils/responses.js';

const router = express.Router();

function daysBetween(start, end) {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const ms = new Date(end).setHours(0,0,0,0) - new Date(start).setHours(0,0,0,0);
  const d = Math.ceil(ms / MS_PER_DAY);
  return Math.max(1, d); // at least 1 day
}

// POST request :- rent a car
router.post('/', async (req, res, next) => {
  try {
    const { userId, carId, startDate, endDate } = req.body;
    if (!userId || !carId || !startDate || !endDate) {
      return badRequest(res, 'userId, carId, startDate, endDate are required');
    }

    const car = await Car.findById(carId);
    if (!car) return notFound(res, 'Car not found');

    // Business rule
    if (!car.available) return badRequest(res, 'Car is not available'); // :contentReference[oaicite:1]{index=1}

    // Mark car unavailable
    car.available = false; // :contentReference[oaicite:2]{index=2}
    await car.save();

    // Create rental with start and end dates
    const rental = await Rental.create({ userId, carId, startDate, endDate }); // :contentReference[oaicite:3]{index=3}

    return created(res, rental, 'Rental created');
  } catch (e) { next(e); }
});

/** PUT requuest :— return car, calculate totalCost, mark car available */
router.put('/:id/return', async (req, res, next) => {
  try {
    const rental = await Rental.findById(req.params.id).populate('carId');
    if (!rental) return notFound(res, 'Rental not found');

    const car = await Car.findById(rental.carId._id);
    if (!car) return notFound(res, 'Car not found for this rental');

    const numberOfDays = daysBetween(rental.startDate, rental.endDate);
    const totalCost = numberOfDays * rental.carId.dailyRate; // totalCost = rate × days  :contentReference[oaicite:4]{index=4}

    rental.totalCost = totalCost;
    await rental.save();

    // Mark car available again
    car.available = true; // :contentReference[oaicite:5]{index=5}
    await car.save();

    const updated = await Rental.findById(rental._id).populate('carId');
    return ok(res, { rental: updated, numberOfDays, totalCost }, 'Car returned');
  } catch (e) { next(e); }
});

export default router;
