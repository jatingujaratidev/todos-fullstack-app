const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  color: { type: String, default: '#3B82F6' },
  dueDate: { type: Date, default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }, // Default due in 14 days
  status: { type: String, enum: ['On Track', 'At Risk', 'Delayed', 'Completed'], default: 'On Track' },
  collaboratorsCount: { type: Number, default: 3 }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
