const Project = require('../models/Project');
const Task = require('../models/Task');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
exports.getDashboardStats = async (req, res, next) => {
  try {
    let totalProjects, totalTasks, completedTasks, pendingTasks, overdueTasks;

    const now = new Date();

    if (req.user.role === 'ADMIN') {
      totalProjects = await Project.countDocuments();
      totalTasks = await Task.countDocuments();
      completedTasks = await Task.countDocuments({ status: 'COMPLETED' });
      pendingTasks = await Task.countDocuments({ status: { $ne: 'COMPLETED' } });
      overdueTasks = await Task.countDocuments({ dueDate: { $lt: now }, status: { $ne: 'COMPLETED' } });
    } else {
      // Member specific stats
      totalProjects = await Project.countDocuments({
        $or: [
          { createdBy: req.user.id },
          { members: req.user.id }
        ]
      });
      totalTasks = await Task.countDocuments({ assignedTo: req.user.id });
      completedTasks = await Task.countDocuments({ assignedTo: req.user.id, status: 'COMPLETED' });
      pendingTasks = await Task.countDocuments({ assignedTo: req.user.id, status: { $ne: 'COMPLETED' } });
      overdueTasks = await Task.countDocuments({ assignedTo: req.user.id, dueDate: { $lt: now }, status: { $ne: 'COMPLETED' } });
    }

    res.status(200).json({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks
    });
  } catch (error) {
    next(error);
  }
};
