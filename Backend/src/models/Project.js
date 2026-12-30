import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    client: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Review', 'On Hold'],
      default: 'In Progress',
    },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    image: { type: String, default: '' },
    video: { type: String, default: '' },
    description: { type: String, required: true, trim: true },
    details: { type: String, default: '', trim: true },
    projectLink: { type: String, default: '', trim: true },
    githubLink: { type: String, default: '', trim: true },
    technologies: { type: String, default: '', trim: true },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
