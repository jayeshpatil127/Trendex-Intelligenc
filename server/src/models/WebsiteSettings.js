import mongoose from 'mongoose';

const websiteSettingsSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      default: 'Trendex Intelligence',
      trim: true,
    },
    whatsappNumber: {
      type: String,
      default: '919876543210',
      trim: true,
    },
    whatsappDefaultMessage: {
      type: String,
      default: 'Hello! I would like to enquire about your financial & trading education programs.',
      trim: true,
    },
    email: {
      type: String,
      default: 'support@trendexintelligence.com',
      trim: true,
    },
    address: {
      type: String,
      default: 'Financial District, Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051',
      trim: true,
    },
    googleFormUrl: {
      type: String,
      default: 'https://docs.google.com/forms/d/e/1FAIpQLSc-demo-trading-guide-form/viewform',
      trim: true,
    },
    instagramUrl: {
      type: String,
      default: 'https://instagram.com/trendexintelligence',
      trim: true,
    },
    youtubeUrl: {
      type: String,
      default: 'https://youtube.com/@trendexintelligence',
      trim: true,
    },
    telegramUrl: {
      type: String,
      default: 'https://t.me/trendexintelligence',
      trim: true,
    },
    riskDisclaimer: {
      type: String,
      default: 'Trading in equities, derivatives (F&O), commodities, and currencies involves significant risk of capital loss. Past performance is not indicative of future returns. All educational materials, seminars, and consultations provided are strictly for educational and informational purposes only and do not constitute investment advice or trading calls. SEBI registration regulations apply. Consult a certified financial advisor before making any investment decisions.',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const WebsiteSettings = mongoose.model('WebsiteSettings', websiteSettingsSchema);
