import mongoose from 'mongoose';

const benchResourceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    experience: {
      type: Number,
      required: [true, 'Experience is required'],
      min: 0,
      default: 0,
    },
    techStack: {
      type: [String],
      required: [true, 'At least one tech stack item is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Tech stack must contain at least one technology',
      },
    },
    monthlyRate: {
      type: String,
      required: [true, 'Monthly rate is required'],
      trim: true,
    },
    availability: {
      type: String,
      enum: ['Immediate', 'Within 1 week', 'Within 2 weeks'],
      default: 'Immediate',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const BenchResource = mongoose.model('BenchResource', benchResourceSchema);

export default BenchResource;