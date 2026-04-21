const Todo = require('../models/Todo');

exports.getTodosByProject = async (req, res) => {
  try {
    const todos = await Todo.find({ project: req.params.projectId, user: req.user._id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title, description, dueDate, project, priority, category } = req.body;
    if (!title || !project) return res.status(400).json({ error: 'Title and project are required' });

    const todo = new Todo({
      title,
      description,
      project,
      dueDate,
      priority,
      category,
      user: req.user._id
    });

    await todo.save();
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { title, description, completed, dueDate, priority, category } = req.body;
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { title, description, completed, dueDate, priority, category } },
      { new: true }
    );

    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo removed' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
