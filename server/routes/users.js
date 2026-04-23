const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const { getUsers, deleteUser } = require('../controllers/userController');

const router = express.Router();

router.get('/', auth, getUsers);
router.delete('/:id', auth, authorize('Admin'), deleteUser);

module.exports = router;
