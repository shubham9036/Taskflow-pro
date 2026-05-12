const Project = require('../models/Project');
const Task = require('../models/Task');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
exports.getProjects = async (req, res, next) => {
  try {
    let projects;
    
    // If admin, can see all projects. If member, only see assigned projects
    if (req.user.role === 'ADMIN') {
      projects = await Project.find().populate('createdBy', 'name email').populate('members', 'name email avatar');
    } else {
      projects = await Project.find({
        $or: [
          { createdBy: req.user.id },
          { members: req.user.id }
        ]
      }).populate('createdBy', 'name email').populate('members', 'name email avatar');
    }

    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
exports.getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('members', 'name email avatar');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Check permissions
    if (req.user.role !== 'ADMIN' && 
        project.createdBy._id.toString() !== req.user.id &&
        !project.members.some(m => m._id.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to access this project' });
    }

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private (Admin only)
exports.createProject = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    // Ensure only admins can create projects
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only admins can create projects' });
    }

    const project = await Project.create(req.body);

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private (Admin only)
exports.updateProject = async (req, res, next) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Ensure only admins can update projects
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only admins can update projects' });
    }

    project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private (Admin only)
exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Ensure only admins can delete projects
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only admins can delete projects' });
    }

    await project.deleteOne();
    
    // Delete associated tasks
    await Task.deleteMany({ projectId: req.params.id });

    res.status(200).json({ message: 'Project removed' });
  } catch (error) {
    next(error);
  }
};
