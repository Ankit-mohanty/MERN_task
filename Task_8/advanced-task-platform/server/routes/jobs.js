import { Router } from 'express';
import {
  addEmailJob,
  getJobStatus,
  getQueueStats,
  getRecentJobs,
  retryJob,
} from '../controllers/jobController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { emailJobSchema } from '../validations/schemas.js';

const router = Router();
router.use(authenticate);

router.post('/email', validate(emailJobSchema), addEmailJob);
router.get('/status/:id', getJobStatus);
router.get('/queues', getQueueStats);
router.get('/recent', getRecentJobs);
router.post('/retry/:id', retryJob);

export default router;
