import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    salary: { type: String, required: true, trim: true },
    requirement: { type: String, required: true, trim: true },
    qualification: { type: String, required: true, trim: true },
    jobType: {
      type: String,
      enum: ['Full Time', 'Remote', 'Contract'],
      default: 'Full Time',
    },
    status: {
      type: String,
      enum: ['Open', 'Closed', 'Draft'],
      default: 'Open',
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Career', careerSchema);
