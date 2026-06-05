const express = require('express');
const {
  createFeedback,
  getAllFeedbacks,
  getFeedbackById,
  updateFeedback,
  deleteFeedback,
  addResponse,
  getUserFeedbacks,
} = require('../controllers/feedbackController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

// All feedback routes require authentication
router.use(protect);

// Public feedback routes (authenticated users)
router.post('/', createFeedback);
router.get('/', getAllFeedbacks);
router.get('/user/my-feedbacks', getUserFeedbacks);
router.get('/:id', getFeedbackById);
router.put('/:id', updateFeedback);
router.delete('/:id', deleteFeedback);
router.post('/:id/responses', addResponse);

module.exports = router;
