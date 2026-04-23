const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  addComment
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', auth, getTasks);
router.get('/:id', auth, getTask);
router.post('/', auth, createTask);
router.put('/:id', auth, updateTask);
router.delete('/:id', auth, authorize('Admin'), deleteTask);
router.post('/:id/comments', auth, addComment);

module.exports = router;