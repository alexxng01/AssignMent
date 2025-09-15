import User from '../models/User.js';

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const updates = {};

    if (req.file) {
      // Save image path or URL
      updates.profileImageUrl = `http://localhost:5001/uploads/${req.file.filename}`;
    }
    if (req.body.name) updates.name = req.body.name;
    if (req.body.email) updates.email = req.body.email;

    const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true });
    res.json({ profileImageUrl: updatedUser.profileImageUrl, user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile image.' });
  }
};
