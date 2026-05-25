import { Router } from 'express';
import {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
  getSavedData,
  saveExternalData,
  deleteSavedData,
} from '../controllers/itemController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createItemSchema,
  updateItemSchema,
  saveExternalDataSchema,
} from '../validations/itemValidations.js';

const router = Router();

// All item routes are protected
router.use(protect);

router.route('/').get(getItems).post(validate(createItemSchema), createItem);

router
  .route('/:id')
  .get(getItem)
  .put(validate(updateItemSchema), updateItem)
  .delete(deleteItem);

// Saved external data routes
router.route('/saved/external').get(getSavedData).post(validate(saveExternalDataSchema), saveExternalData);
router.delete('/saved/external/:id', deleteSavedData);

export default router;
