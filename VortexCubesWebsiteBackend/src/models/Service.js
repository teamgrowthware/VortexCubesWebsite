import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    pricingType: {
      type: String,
      enum: ['Fixed', 'Hourly', 'Custom'],
      default: 'Fixed',
    },
    features: { type: String, required: true },
    deliverables: { type: String, required: true },
    status: {
      type: String,
      enum: ['Active', 'Inactive', 'Draft'],
      default: 'Active',
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);