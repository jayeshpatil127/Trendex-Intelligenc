import { Service } from '../models/Service.js';

// Helper to make slug
const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');

// @desc    Get active services for public website
// @route   GET /api/services
// @access  Public
export const getPublicServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 });
    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all services for admin
// @route   GET /api/admin/services
// @access  Private
export const getAllServicesAdmin = async (req, res, next) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new service
// @route   POST /api/admin/services
// @access  Private
export const createService = async (req, res, next) => {
  try {
    const { title, shortDescription, fullDescription, icon, isHighRisk, riskWarning, isActive, order, features } = req.body;

    if (!title || !shortDescription) {
      return res.status(400).json({
        success: false,
        message: 'Title and short description are required',
      });
    }

    let slug = slugify(title);
    // Check if slug exists
    const existing = await Service.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const service = await Service.create({
      title: title.trim(),
      slug,
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription ? fullDescription.trim() : '',
      icon: icon || 'TrendingUp',
      isHighRisk: Boolean(isHighRisk),
      riskWarning: riskWarning ? riskWarning.trim() : '',
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      order: order ? Number(order) : 0,
      features: Array.isArray(features) ? features : [],
    });

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      service,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a service
// @route   PUT /api/admin/services/:id
// @access  Private
export const updateService = async (req, res, next) => {
  try {
    const { title, shortDescription, fullDescription, icon, isHighRisk, riskWarning, isActive, order, features } = req.body;

    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    if (title) service.title = title.trim();
    if (shortDescription) service.shortDescription = shortDescription.trim();
    if (fullDescription !== undefined) service.fullDescription = fullDescription.trim();
    if (icon) service.icon = icon;
    if (isHighRisk !== undefined) service.isHighRisk = Boolean(isHighRisk);
    if (riskWarning !== undefined) service.riskWarning = riskWarning.trim();
    if (isActive !== undefined) service.isActive = Boolean(isActive);
    if (order !== undefined) service.order = Number(order);
    if (features !== undefined) service.features = Array.isArray(features) ? features : [];

    await service.save();

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      service,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a service
// @route   DELETE /api/admin/services/:id
// @access  Private
export const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
