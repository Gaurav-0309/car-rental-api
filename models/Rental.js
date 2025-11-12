import mongoose from 'mongoose';

const rentalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
    startDate: { type: Date, required: true },
    endDate:   { type: Date, required: true },
    totalCost: { type: Number } // set on return
  },
  { timestamps: true }
);

export default mongoose.model('Rental', rentalSchema);
