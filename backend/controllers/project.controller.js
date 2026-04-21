const Project = require('../models/Project');

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createProject = async (req, res) => {
  try {
    const { name, color, dueDate, status } = req.body;
    if (!name) return res.status(400).json({ error: 'Project name is required' });

    const project = new Project({
      name,
      color: color || '#3B82F6',
      dueDate,
      status,
      user: req.user._id
    });

    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { name, color, dueDate, status } = req.body;
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { name, color, dueDate, status },
      { new: true }
    );

    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!project) return res.status(404).json({ error: 'Project not found' });

    const Todo = require('../models/Todo');
    await Todo.deleteMany({ project: req.params.id });

    res.json({ message: 'Project removed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
