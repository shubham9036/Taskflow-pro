const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Get all tasks for a project
// @route   GET /api/tasks/project/:projectId
// @access  Private
exports.getTasks = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Check permissions
    if (req.user.role !== 'ADMIN' && 
        project.createdBy.toString() !== req.user.id &&
        !project.members.includes(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to access tasks for this project' });
    }

    const tasks = await Task.find({ projectId: req.params.projectId })
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email')
      .populate('comments.userId', 'name avatar');

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private (Admin only)
exports.createTask = async (req, res, next) => {
  try {
    req.body.createdBy = req.user.id;

    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only admins can create tasks' });
    }

    const project = await Project.findById(req.body.projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const task = await Task.create(req.body);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check permissions - Admin can update any, Member can only update assigned
    if (req.user.role !== 'ADMIN' && task.assignedTo?.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    // Members cannot change certain fields like assignedTo or projectId
    if (req.user.role !== 'ADMIN') {
      delete req.body.assignedTo;
      delete req.body.projectId;
      delete req.body.priority; // Maybe members can't change priority?
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('assignedTo', 'name email avatar');

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private (Admin only)
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only admins can delete tasks' });
    }

    await task.deleteOne();

    res.status(200).json({ message: 'Task removed' });
  } catch (error) {
    next(error);
  }
};
