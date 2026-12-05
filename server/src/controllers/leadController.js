import { Lead } from '../models/Lead.js';

// @desc    Submit Talk to an Expert enquiry
// @route   POST /api/leads
// @access  Public
export const createLead = async (req, res, next) => {
  try {
    const { fullName, whatsappNumber, interestedService, question, source } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Full Name is required',
      });
    }

    if (!whatsappNumber || !whatsappNumber.trim()) {
      return res.status(400).json({
        success: false,
        message: 'WhatsApp Number is required',
      });
    }

    const cleanedNumber = whatsappNumber.replace(/\D/g, '');
    if (cleanedNumber.length !== 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit WhatsApp number',
      });
    }

    if (!interestedService || !interestedService.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please select an interested service',
      });
    }

    const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    const newLead = await Lead.create({
      fullName: fullName.trim(),
      whatsappNumber: cleanedNumber,
      interestedService: interestedService.trim(),
      question: question ? question.trim() : '',
      source: source || 'Talk to an Expert Form',
      ipAddress: String(ipAddress),
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our expert will contact you shortly on WhatsApp.',
      leadId: newLead._id,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all leads with search, filter and pagination
// @route   GET /api/admin/leads
// @access  Private
export const getAdminLeads = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 50 } = req.query;

    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { fullName: searchRegex },
        { whatsappNumber: searchRegex },
        { interestedService: searchRegex },
        { question: searchRegex },
        { internalNotes: searchRegex },
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 50;
    const skip = (pageNum - 1) * limitNum;

    const [leads, total] = await Promise.all([
      Lead.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Lead.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: leads.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      leads,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics for leads
// @route   GET /api/admin/leads/stats
// @access  Private
export const getLeadStats = async (req, res, next) => {
  try {
    const [total, newCount, calledCount, interestedCount, notInterestedCount] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'New' }),
      Lead.countDocuments({ status: 'Called' }),
      Lead.countDocuments({ status: 'Interested' }),
      Lead.countDocuments({ status: 'Not Interested' }),
    ]);

    // Calculate recent 7 days count
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentLeads = await Lead.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    res.status(200).json({
      success: true,
      stats: {
        total,
        new: newCount,
        called: calledCount,
        interested: interestedCount,
        notInterested: notInterestedCount,
        recentLeads,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single lead details
// @route   GET /api/admin/leads/:id
// @access  Private
export const getLeadById = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry lead not found',
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update lead status & notes
// @route   PATCH /api/admin/leads/:id
// @access  Private
export const updateLead = async (req, res, next) => {
  try {
    const { status, internalNotes } = req.body;

    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry lead not found',
      });
    }

    if (status) {
      if (!['New', 'Called', 'Interested', 'Not Interested'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status value',
        });
      }
      lead.status = status;
    }

    if (typeof internalNotes === 'string') {
      lead.internalNotes = internalNotes.trim();
    }

    await lead.save();

    res.status(200).json({
      success: true,
      message: 'Lead updated successfully',
      lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a lead
// @route   DELETE /api/admin/leads/:id
// @access  Private
export const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry lead not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Export all leads to CSV
// @route   GET /api/admin/leads/export
// @access  Private
export const exportLeadsCSV = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { fullName: searchRegex },
        { whatsappNumber: searchRegex },
        { interestedService: searchRegex },
      ];
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 });

    // Format into CSV lines
    const escapeCsv = (str) => {
      if (str === null || str === undefined) return '""';
      const value = String(str).replace(/"/g, '""');
      return `"${value}"`;
    };

    const headers = [
      'ID',
      'Full Name',
      'WhatsApp Number',
      'Interested Service',
      'Question',
      'Status',
      'Internal Notes',
      'Source',
      'Submitted At',
    ];

    const rows = leads.map((l) => [
      escapeCsv(l._id),
      escapeCsv(l.fullName),
      escapeCsv(l.whatsappNumber),
      escapeCsv(l.interestedService),
      escapeCsv(l.question),
      escapeCsv(l.status),
      escapeCsv(l.internalNotes),
      escapeCsv(l.source),
      escapeCsv(new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

    const timestamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="Trendex_Leads_${timestamp}.csv"`);
    res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};
