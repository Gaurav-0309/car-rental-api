import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    dailyRate: { type: Number, required: true, min: 0 },
    available: { type: Boolean, default: true } // per spec
  },
  { timestamps: true }
);

export default mongoose.model('Car', carSchema);
