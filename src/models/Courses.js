import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    default: 0,
  },
  instructor: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '', // URL to thumbnail
  },
  category: {
    type: String,
    enum: ['development', 'design', 'marketing', 'other'],
    default: 'other',
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Course || mongoose.model('Course', courseSchema);
