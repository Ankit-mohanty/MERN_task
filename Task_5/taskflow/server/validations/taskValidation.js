// server/validations/taskValidation.js
import Joi from 'joi';

const taskBody = {
  title: Joi.string().trim().min(2).max(120).required().messages({
    'string.min': 'Title must be at least 2 characters',
    'string.max': 'Title cannot exceed 120 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().allow('').max(1000).messages({
    'string.max': 'Description cannot exceed 1000 characters',
  }),
  status: Joi.string().valid('todo', 'in-progress', 'done').messages({
    'any.only': 'Status must be todo, in-progress, or done',
  }),
  priority: Joi.string().valid('low', 'medium', 'high').messages({
    'any.only': 'Priority must be low, medium, or high',
  }),
  dueDate: Joi.date().allow(null, '').messages({
    'date.base': 'Due date must be a valid date',
  }),
  tags: Joi.array().items(Joi.string().trim().max(30)).max(10).messages({
    'array.max': 'Maximum 10 tags allowed',
  }),
};

export const createTaskSchema = Joi.object(taskBody);

export const updateTaskSchema = Joi.object({
  title: taskBody.title.optional(),
  description: taskBody.description,
  status: taskBody.status,
  priority: taskBody.priority,
  dueDate: taskBody.dueDate,
  tags: taskBody.tags,
}).min(1); // at least one field required for PATCH-style update via PUT
