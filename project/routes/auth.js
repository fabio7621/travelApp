const express = require('express');
const { getAllUsers } = require('../services/userService');

const router = express.Router();

router.get('/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
});

module.exports = router;
