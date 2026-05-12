const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/')
  .post(authorize('ADMIN'), createTask);

router.route('/:id')
  .put(updateTask)
  .delete(authorize('ADMIN'), deleteTask);

router.route('/project/:projectId')
  .get(getTasks);

module.exports = router;
