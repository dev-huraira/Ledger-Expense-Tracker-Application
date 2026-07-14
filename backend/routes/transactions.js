const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { protect } = require('../middleware/auth');

// Protect all routes under this router
router.use(protect);

// @desc    Get all transactions for the logged-in user
// @route   GET /api/transactions
// @access  Private
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @desc    Add transaction for the logged-in user
// @route   POST /api/transactions
// @access  Private
router.post('/', async (req, res) => {
  try {
    const { description, amount, type, category, date } = req.body;
    
    // Manual validation helper
    if (!description || !amount || !type || !category) {
      return res.status(400).json({
        success: false,
        error: 'Please provide description, amount, type, and category'
      });
    }

    const transaction = await Transaction.create({
      user: req.user.id, // Associate transaction with user
      description,
      amount,
      type,
      category,
      date: date || undefined
    });

    return res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    } else {
      return res.status(500).json({
        success: false,
        error: 'Server Error'
      });
    }
  }
});

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Private
router.put('/:id', async (req, res) => {
  try {
    const { description, amount, type, category, date } = req.body;

    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'No transaction found with this ID'
      });
    }

    // Make sure transaction belongs to the logged-in user
    if (transaction.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'User not authorized to update this entry'
      });
    }

    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { description, amount, type, category, date },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    } else {
      return res.status(500).json({
        success: false,
        error: 'Server Error'
      });
    }
  }
});

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'No transaction found with this ID'
      });
    }

    // Make sure transaction belongs to user
    if (transaction.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'User not authorized to delete this entry'
      });
    }

    await transaction.deleteOne();

    return res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

module.exports = router;
