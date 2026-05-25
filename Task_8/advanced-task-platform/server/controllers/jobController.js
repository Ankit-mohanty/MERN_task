import jobService from '../services/jobService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendCreated } from '../utils/apiResponse.js';

export const addEmailJob = asyncHandler(async (req, res) => {
  const result = await jobService.addEmailJob(req.body, req.userId);
  return sendCreated(res, result, 'Email job queued successfully');
});

export const getJobStatus = asyncHandler(async (req, res) => {
  const job = await jobService.getJobStatus(req.params.id);
  return sendSuccess(res, { job }, 'Job status retrieved');
});

export const getQueueStats = asyncHandler(async (req, res) => {
  const stats = await jobService.getQueueStats();
  return sendSuccess(res, { stats }, 'Queue stats retrieved');
});

export const getRecentJobs = asyncHandler(async (req, res) => {
  const jobs = await jobService.getRecentJobs(parseInt(req.query.limit) || 20);
  return sendSuccess(res, { jobs }, 'Recent jobs retrieved');
});

export const retryJob = asyncHandler(async (req, res) => {
  const result = await jobService.retryFailedJob(req.params.id);
  return sendSuccess(res, result, 'Job retry initiated');
});
