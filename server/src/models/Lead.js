import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full Name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
    },
    whatsappNumber: {
      type: String,
      required: [true, 'WhatsApp number is required'],
      trim: true,
      match: [/^\d{10}$/, 'WhatsApp number must be exactly 10 digits'],
      index: true,
    },
    interestedService: {
      type: String,
      required: [true, 'Interested service is required'],
      trim: true,
    },
    question: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'Called', 'Interested', 'Not Interested'],
      default: 'New',
      index: true,
    },
    internalNotes: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      default: 'Talk to an Expert Form',
    },
    ipAddress: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Helpful index for sorting by date
leadSchema.index({ createdAt: -1 });

export const Lead = mongoose.model('Lead', leadSchema);
