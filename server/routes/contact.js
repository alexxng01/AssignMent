import express from 'express';
import Contact from '../models/Contact.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Send contact message (public route for guests, authenticated for users)
router.post('/send', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const contactMessage = new Contact({
      name,
      email,
      subject,
      message,
      senderId: req.user?._id,
      senderRole: req.user?.role || 'guest'
    });

    await contactMessage.save();

    res.status(201).json({
      message: 'Message sent successfully',
      messageId: contactMessage._id
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Get all contact messages (admin and instructor only)
router.get('/messages', authenticateToken, authorizeRoles('admin', 'instructor'), async (req, res) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (priority && priority !== 'all') filter.priority = priority;

    const messages = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('senderId', 'name email role')
      .populate('replies.repliedBy', 'name email');

    const total = await Contact.countDocuments(filter);

    res.json({
      messages,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
});

// Update message status
router.patch('/messages/:messageId', authenticateToken, authorizeRoles('admin', 'instructor'), async (req, res) => {
  try {
    const { messageId } = req.params;
    const { status } = req.body;

    const message = await Contact.findByIdAndUpdate(
      messageId,
      { status },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json({
      message: 'Status updated successfully',
      contactMessage: message
    });
  } catch (error) {
    console.error('Update message status error:', error);
    res.status(500).json({ message: 'Failed to update message status' });
  }
});

// Reply to message
router.post('/messages/:messageId/reply', authenticateToken, authorizeRoles('admin', 'instructor'), async (req, res) => {
  try {
    const { messageId } = req.params;
    const { reply } = req.body;

    if (!reply) {
      return res.status(400).json({ message: 'Reply message is required' });
    }

    const message = await Contact.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    message.replies.push({
      message: reply,
      repliedBy: req.user._id
    });
    message.status = 'replied';

    await message.save();

    res.json({
      message: 'Reply sent successfully',
      contactMessage: message
    });
  } catch (error) {
    console.error('Reply to message error:', error);
    res.status(500).json({ message: 'Failed to send reply' });
  }
});

export default router;
