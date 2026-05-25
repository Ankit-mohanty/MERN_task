// server/services/taskService.js
import Task from '../models/Task.js';

/**
 * Service layer — all DB interactions live here.
 * Controllers call services; services call models.
 */

export const getAllTasks = async ({ status, priority, search, sort = '-createdAt' }) => {
  const filter = {};

  if (status)   filter.status   = status;
  if (priority) filter.priority = priority;
  if (search) {
    filter.$or = [
      { title:       { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags:        { $in: [new RegExp(search, 'i')] } },
    ];
  }

  const tasks = await Task.find(filter).sort(sort).lean({ virtuals: true });
  return tasks;
};

export const getTaskById = async (id) => {
  const task = await Task.findById(id).lean({ virtuals: true });
  return task; // null if not found
};

export const createTask = async (data) => {
  const task = await Task.create(data);
  return task.toObject({ virtuals: true });
};

export const updateTask = async (id, data) => {
  const task = await Task.findByIdAndUpdate(id, data, {
    new: true,            // return updated document
    runValidators: true,  // run schema validators on update
  }).lean({ virtuals: true });
  return task; // null if not found
};

export const deleteTask = async (id) => {
  const task = await Task.findByIdAndDelete(id).lean();
  return task; // null if not found
};

export const getStats = async () => {
  const [total, todo, inProgress, done, highPriority] = await Promise.all([
    Task.countDocuments(),
    Task.countDocuments({ status: 'todo' }),
    Task.countDocuments({ status: 'in-progress' }),
    Task.countDocuments({ status: 'done' }),
    Task.countDocuments({ priority: 'high' }),
  ]);
  return { total, todo, inProgress, done, highPriority };
};
