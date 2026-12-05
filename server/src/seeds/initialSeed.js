import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin.js';
import { Service } from '../models/Service.js';
import { WebsiteSettings } from '../models/WebsiteSettings.js';
import { MarketNews } from '../models/MarketNews.js';

export const seedInitialData = async () => {
  try {
    // 1. Seed Admin
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@trendex.com').toLowerCase().trim();
    const existingAdmin = await Admin.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const rawPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(rawPassword, salt);

      await Admin.create({
        name: 'Head Administrator',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      console.log(`[Seed] Initial Admin account created: ${adminEmail} (password: ${rawPassword})`);
    }

    // 2. Seed Default Website Settings
    const settingsCount = await WebsiteSettings.countDocuments();
    if (settingsCount === 0) {
      await WebsiteSettings.create({
        brandName: 'Trendex Intelligence',
        whatsappNumber: '919876543210',
        whatsappDefaultMessage: 'Hello! I would like to enquire about your financial and trading education programs.',
        email: 'contact@trendexintelligence.com',
        address: 'Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051',
        googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc-demo-trading-guide-form/viewform',
        instagramUrl: 'https://instagram.com/trendexintelligence',
        youtubeUrl: 'https://youtube.com/@trendexintelligence',
        telegramUrl: 'https://t.me/trendexintelligence',
      });
      console.log('[Seed] Default Website Settings seeded');
    }

    // 3. Seed Default 6 Services if empty
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      const initialServices = [
        {
          title: 'Equity Trading Education',
          slug: 'equity-trading-education',
          shortDescription: 'Master fundamental and technical analysis, price action setups, risk management, and market cycle psychology for cash equities.',
          fullDescription: 'Comprehensive learning program focused on long-term wealth creation and short-term swing trading principles in the Indian equity markets.',
          icon: 'TrendingUp',
          isHighRisk: false,
          riskWarning: '',
          isActive: true,
          order: 1,
          features: [
            'Market Structure & Candlestick Analysis',
            'Support & Resistance with Volume Spread',
            'Risk-to-Reward Ratio Calculations',
            'Live Market Observation Sessions'
          ]
        },
        {
          title: 'Futures & Options Education',
          slug: 'futures-and-options-education',
          shortDescription: 'In-depth conceptual study of derivatives, option Greeks, payoff diagrams, hedging strategies, and volatility analysis.',
          fullDescription: 'Structured derivatives training designed to demystify complex options pricing, strike selection, delta hedging, and disciplined position sizing.',
          icon: 'Activity',
          isHighRisk: true,
          riskWarning: 'Regulatory Warning: According to SEBI study, 9 out of 10 individual traders in equity Futures and Options Segment incur net losses. F&O trading involves substantial risk of loss and is not suitable for all investors.',
          isActive: true,
          order: 2,
          features: [
            'Options Greeks (Delta, Gamma, Theta, Vega)',
            'Non-Directional & Hedging Strategies',
            'Open Interest (OI) & PCR Data Interpretation',
            'Strict Capital Protection & Stop-Loss Frameworks'
          ]
        },
        {
          title: 'IPO Education',
          slug: 'ipo-education',
          shortDescription: 'Understand Draft Red Herring Prospectus (DRHP), valuation multiples, anchor allocations, and listing day dynamics.',
          fullDescription: 'Learn how to analyze companies coming for Initial Public Offerings, examine financial balance sheets, and evaluate listing gain probabilities.',
          icon: 'BarChart2',
          isHighRisk: false,
          riskWarning: '',
          isActive: true,
          order: 3,
          features: [
            'DRHP & RHP Prospectus Reading',
            'P/E Multiples & Peer Comparison',
            'Grey Market Premium (GMP) Interpretation',
            'Allotment Process & Category Quotas'
          ]
        },
        {
          title: 'Mutual Funds & SIP Education',
          slug: 'mutual-funds-and-sip-education',
          shortDescription: 'Build long-term compounded wealth through index funds, debt allocation, step-up SIPs, and asset allocation strategies.',
          fullDescription: 'Navigate through mutual fund schemes, expense ratios, portfolio overlap, CAGR calculations, and goal-oriented financial planning.',
          icon: 'PieChart',
          isHighRisk: false,
          riskWarning: '',
          isActive: true,
          order: 4,
          features: [
            'Active vs. Passive (Index) Investing',
            'Asset Allocation & Portfolio Rebalancing',
            'Expense Ratio & Tracking Error Analysis',
            'Tax-Saving (ELSS) & Retirement Planning'
          ]
        },
        {
          title: 'Free Trading Guide',
          slug: 'free-trading-guide',
          shortDescription: 'Get access to our curated starter handbook covering market basics, chart patterns, risk checklists, and trader glossary.',
          fullDescription: 'A downloadable primer crafted for beginners to build foundational market literacy without confusing jargon.',
          icon: 'BookOpen',
          isHighRisk: false,
          riskWarning: '',
          isActive: true,
          order: 5,
          features: [
            '50+ Illustrated Chart Formations',
            'Essential Risk Checklist before Entry',
            'Trading Terms & SEBI Glossary',
            'Direct PDF Download & Google Form Access'
          ]
        },
        {
          title: 'Expert Consultation',
          slug: 'expert-consultation',
          shortDescription: 'One-on-one educational guidance to review your learning path, analyze discipline bottlenecks, and structure your market study.',
          fullDescription: 'Personalized mentoring sessions focused strictly on educational mentorship, rule-based execution, and financial literacy.',
          icon: 'Headphones',
          isHighRisk: false,
          riskWarning: '',
          isActive: true,
          order: 6,
          features: [
            'Personalized Learning Roadmap',
            'Trading Psychology & Emotional Discipline',
            'Trading Journal Audit & Review',
            'Q&A with Seasoned Market Educators'
          ]
        }
      ];

      await Service.insertMany(initialServices);
      console.log('[Seed] 6 Initial trading educational services seeded');
    }

    // 4. Seed Default Market News if empty
    const newsCount = await MarketNews.countDocuments();
    if (newsCount === 0) {
      const initialNews = [
        {
          title: 'RBI Monetary Policy Outlook: Understanding Repo Rate Decisions & Bond Yield Sensitivity',
          tag: 'UPDATE',
          summary:
            'Learn how central bank repo rate expectations influence banking margins, borrowing costs, and equity market sector rotation.',
          link: '',
          isActive: true,
          order: 1,
        },
        {
          title: 'SEBI Derivatives Framework: Why Position Sizing & Stop-Loss Discipline Matter in F&O',
          tag: 'POLICY',
          summary:
            'A breakdown of SEBI risk disclosures for retail derivatives traders, highlighting margin requirements and capital preservation rules.',
          link: '',
          isActive: true,
          order: 2,
        },
        {
          title: 'Primary Market Watch: How to Read DRHP Financials & Peer Valuations Before IPOs',
          tag: 'IPO',
          summary:
            'Educational checklist covering revenue consistency, debt-to-equity ratios, and institutional anchor book participation.',
          link: '',
          isActive: true,
          order: 3,
        },
        {
          title: 'Global Semiconductor & Index Flows: Key Takeaways on Volatility & Hedging Concepts',
          tag: 'GLOBAL',
          summary:
            'Understanding how global macro data, currency movements, and index volatility affect domestic cash and derivatives markets.',
          link: '',
          isActive: true,
          order: 4,
        },
      ];

      await MarketNews.insertMany(initialNews);
      console.log('[Seed] Initial market news headlines seeded');
    }
  } catch (err) {
    console.error('[Seed Error]:', err.message);
  }
};
