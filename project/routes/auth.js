const express = require('express');
const User = require('../models/User');
const { readJson } = require('../lib/jsonStore');

const router = express.Router();

router.get('/users', async (req, res) => {
  try {
    if (process.env.DATA_SOURCE === 'json') {
      const users = await readJson('users.json');
      const sanitized = users.map(({ password, ...rest }) => rest);
      return res.json(sanitized);
    }

    const users = await User.find().select('-password').sort({ created_at: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
});

module.exports = router;
