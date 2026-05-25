import { asyncHandler } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import itemService from '../services/itemService.js';
import { MESSAGES } from '../constants/index.js';

export const getItems = asyncHandler(async (req, res) => {
  const { items, pagination } = await itemService.getItems(req.user._id, req.query);
  ApiResponse.paginated(res, items, pagination, MESSAGES.ITEMS_FETCHED);
});

export const getItem = asyncHandler(async (req, res) => {
  const item = await itemService.getItemById(req.params.id, req.user._id);
  ApiResponse.success(res, { item });
});

export const createItem = asyncHandler(async (req, res) => {
  const item = await itemService.createItem(req.body, req.user._id);
  ApiResponse.created(res, { item }, MESSAGES.ITEM_CREATED);
});

export const updateItem = asyncHandler(async (req, res) => {
  const item = await itemService.updateItem(req.params.id, req.user._id, req.body);
  ApiResponse.success(res, { item }, MESSAGES.ITEM_UPDATED);
});

export const deleteItem = asyncHandler(async (req, res) => {
  await itemService.deleteItem(req.params.id, req.user._id);
  ApiResponse.success(res, null, MESSAGES.ITEM_DELETED);
});

// Saved external data
export const getSavedData = asyncHandler(async (req, res) => {
  const { source } = req.query;
  const data = await itemService.getSavedData(req.user._id, source);
  ApiResponse.success(res, { savedData: data });
});

export const saveExternalData = asyncHandler(async (req, res) => {
  const saved = await itemService.saveExternalData(req.user._id, req.body);
  ApiResponse.created(res, { saved }, MESSAGES.EXTERNAL_DATA_SAVED);
});

export const deleteSavedData = asyncHandler(async (req, res) => {
  await itemService.deleteSavedData(req.params.id, req.user._id);
  ApiResponse.success(res, null, 'Saved data removed');
});
