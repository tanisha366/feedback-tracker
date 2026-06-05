const Feedback = require('../models/Feedback');

exports.createFeedback = async (req, res, next) => {
  try {
    const { title, description, category, priority, rating } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        message: 'Please provide title, description, and category',
      });
    }

    const feedback = new Feedback({
      title,
      description,
      category,
      priority,
      rating,
      userId: req.user.id,
    });

    await feedback.save();
    await feedback.populate('userId', 'name email');

    res.status(201).json({
      success: true,
      message: 'Feedback created successfully',
      data: feedback,
    });
  } catch (error) {
    next(error);
  }
};


exports.getAllFeedbacks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.priority) filter.priority = req.query.priority;

    const total = await Feedback.countDocuments(filter);
    const feedbacks = await Feedback.find(filter)
      .populate('userId', 'name email')
      .populate('responses.responder', 'name email')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      data: feedbacks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single feedback by ID
 * GET /api/feedbacks/:id
 */
exports.getFeedbackById = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('responses.responder', 'name email');

    if (!feedback) {
      return res.status(404).json({
        message: 'Feedback not found',
      });
    }

    res.status(200).json({
      success: true,
      data: feedback,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update feedback
 * PUT /api/feedbacks/:id
 */
exports.updateFeedback = async (req, res, next) => {
  try {
    let feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        message: 'Feedback not found',
      });
    }

    // Check if user owns the feedback or is admin
    if (feedback.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Not authorized to update this feedback',
      });
    }

    // Update fields
    const { title, description, category, priority, status, rating } = req.body;
    if (title) feedback.title = title;
    if (description) feedback.description = description;
    if (category) feedback.category = category;
    if (priority) feedback.priority = priority;
    if (status) feedback.status = status;
    if (rating) feedback.rating = rating;

    await feedback.save();
    await feedback.populate('userId', 'name email');

    res.status(200).json({
      success: true,
      message: 'Feedback updated successfully',
      data: feedback,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete feedback
 * DELETE /api/feedbacks/:id
 */
exports.deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        message: 'Feedback not found',
      });
    }

    // Check if user owns the feedback or is admin
    if (feedback.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Not authorized to delete this feedback',
      });
    }

    await Feedback.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add response to feedback
 * POST /api/feedbacks/:id/responses
 */
exports.addResponse = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: 'Please provide a message',
      });
    }

    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        message: 'Feedback not found',
      });
    }

    const response = {
      responder: req.user.id,
      message,
    };

    feedback.responses.push(response);
    await feedback.save();
    await feedback.populate('userId', 'name email');
    await feedback.populate('responses.responder', 'name email');

    res.status(201).json({
      success: true,
      message: 'Response added successfully',
      data: feedback,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user's feedbacks
 * GET /api/feedbacks/user/my-feedbacks
 */
exports.getUserFeedbacks = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find({ userId: req.user.id })
      .populate('userId', 'name email')
      .populate('responses.responder', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      data: feedbacks,
    });
  } catch (error) {
    next(error);
  }
};
