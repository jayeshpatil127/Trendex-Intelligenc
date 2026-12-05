import { WebsiteSettings } from '../models/WebsiteSettings.js';

// @desc    Get website settings (public)
// @route   GET /api/settings
// @access  Public
export const getPublicSettings = async (req, res, next) => {
  try {
    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = await WebsiteSettings.create({});
    }

    res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update website settings (admin)
// @route   PUT /api/admin/settings
// @access  Private
export const updateSettingsAdmin = async (req, res, next) => {
  try {
    const {
      brandName,
      whatsappNumber,
      whatsappDefaultMessage,
      email,
      address,
      googleFormUrl,
      instagramUrl,
      youtubeUrl,
      telegramUrl,
      riskDisclaimer,
    } = req.body;

    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = new WebsiteSettings();
    }

    if (brandName) settings.brandName = brandName.trim();
    if (whatsappNumber) settings.whatsappNumber = whatsappNumber.trim();
    if (whatsappDefaultMessage) settings.whatsappDefaultMessage = whatsappDefaultMessage.trim();
    if (email) settings.email = email.trim();
    if (address !== undefined) settings.address = address.trim();
    if (googleFormUrl !== undefined) settings.googleFormUrl = googleFormUrl.trim();
    if (instagramUrl !== undefined) settings.instagramUrl = instagramUrl.trim();
    if (youtubeUrl !== undefined) settings.youtubeUrl = youtubeUrl.trim();
    if (telegramUrl !== undefined) settings.telegramUrl = telegramUrl.trim();
    if (riskDisclaimer !== undefined) settings.riskDisclaimer = riskDisclaimer.trim();

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Website settings updated successfully',
      settings,
    });
  } catch (error) {
    next(error);
  }
};
