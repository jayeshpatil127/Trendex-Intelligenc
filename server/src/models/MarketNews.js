import mongoose from 'mongoose';

const marketNewsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Headline title is required'],
      trim: true,
      maxlength: [240, 'Headline cannot exceed 240 characters'],
    },
    tag: {
      type: String,
      trim: true,
      uppercase: true,
      default: 'UPDATE',
      maxlength: [24, 'Tag cannot exceed 24 characters'],
    },
    summary: {
      type: String,
      trim: true,
      default: '',
    },
    link: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

marketNewsSchema.index({ order: 1, publishedAt: -1 });

export const MarketNews = mongoose.model('MarketNews', marketNewsSchema);
