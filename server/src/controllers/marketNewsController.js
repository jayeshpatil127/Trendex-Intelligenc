import { MarketNews } from '../models/MarketNews.js';

// @desc    Get active market news for public top ticker
// @route   GET /api/market-news
// @access  Public
export const getPublicMarketNews = async (req, res, next) => {
  try {
    const news = await MarketNews.find({ isActive: true }).sort({
      order: 1,
      publishedAt: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: news.length,
      news,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all market news items for admin
// @route   GET /api/admin/market-news
// @access  Private
export const getAllMarketNewsAdmin = async (req, res, next) => {
  try {
    const news = await MarketNews.find().sort({
      order: 1,
      publishedAt: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: news.length,
      news,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a market news item
// @route   POST /api/admin/market-news
// @access  Private
export const createMarketNews = async (req, res, next) => {
  try {
    const { title, tag, summary, link, isActive, order, publishedAt } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Headline title is required',
      });
    }

    const newsItem = await MarketNews.create({
      title: title.trim(),
      tag: typeof tag === 'string' ? tag.trim().toUpperCase() : 'UPDATE',
      summary: summary ? summary.trim() : '',
      link: link ? link.trim() : '',
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      order: order !== undefined ? Number(order) : 0,
      publishedAt: publishedAt ? new Date(publishedAt) : new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Market news item created successfully',
      newsItem,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a market news item
// @route   PUT /api/admin/market-news/:id
// @access  Private
export const updateMarketNews = async (req, res, next) => {
  try {
    const { title, tag, summary, link, isActive, order, publishedAt } = req.body;

    const newsItem = await MarketNews.findById(req.params.id);
    if (!newsItem) {
      return res.status(404).json({
        success: false,
        message: 'Market news item not found',
      });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Headline title cannot be empty',
        });
      }
      newsItem.title = title.trim();
    }
    if (tag !== undefined) newsItem.tag = String(tag).trim().toUpperCase();
    if (summary !== undefined) newsItem.summary = String(summary).trim();
    if (link !== undefined) newsItem.link = String(link).trim();
    if (isActive !== undefined) newsItem.isActive = Boolean(isActive);
    if (order !== undefined) newsItem.order = Number(order);
    if (publishedAt) newsItem.publishedAt = new Date(publishedAt);

    await newsItem.save();

    res.status(200).json({
      success: true,
      message: 'Market news item updated successfully',
      newsItem,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a market news item
// @route   DELETE /api/admin/market-news/:id
// @access  Private
export const deleteMarketNews = async (req, res, next) => {
  try {
    const newsItem = await MarketNews.findByIdAndDelete(req.params.id);
    if (!newsItem) {
      return res.status(404).json({
        success: false,
        message: 'Market news item not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Market news item deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
