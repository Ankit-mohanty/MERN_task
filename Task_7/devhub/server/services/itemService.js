import Item from '../models/Item.js';
import SavedExternalData from '../models/SavedExternalData.js';
import { ApiError } from '../utils/ApiError.js';
import { MESSAGES, PAGINATION } from '../constants/index.js';

class ItemService {
  async getItems(userId, query = {}) {
    const {
      page = PAGINATION.DEFAULT_PAGE,
      limit = PAGINATION.DEFAULT_LIMIT,
      category,
      status,
      priority,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const filter = { user: userId };

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const skip = (page - 1) * Math.min(limit, PAGINATION.MAX_LIMIT);
    const limitNum = Math.min(parseInt(limit), PAGINATION.MAX_LIMIT);

    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const [items, total] = await Promise.all([
      Item.find(filter).sort(sort).skip(skip).limit(limitNum).lean(),
      Item.countDocuments(filter),
    ]);

    return {
      items,
      pagination: {
        total,
        page: parseInt(page),
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
        hasMore: skip + items.length < total,
      },
    };
  }

  async getItemById(id, userId) {
    const item = await Item.findOne({ _id: id, user: userId });
    if (!item) throw ApiError.notFound(MESSAGES.ITEM_NOT_FOUND);
    return item;
  }

  async createItem(data, userId) {
    const item = await Item.create({ ...data, user: userId });
    return item;
  }

  async updateItem(id, userId, updateData) {
    const item = await Item.findOneAndUpdate(
      { _id: id, user: userId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
    if (!item) throw ApiError.notFound(MESSAGES.ITEM_NOT_FOUND);
    return item;
  }

  async deleteItem(id, userId) {
    const item = await Item.findOneAndDelete({ _id: id, user: userId });
    if (!item) throw ApiError.notFound(MESSAGES.ITEM_NOT_FOUND);
    return item;
  }

  // Saved External Data
  async getSavedData(userId, source) {
    const filter = { user: userId };
    if (source) filter.source = source;
    return SavedExternalData.find(filter).sort({ createdAt: -1 }).lean();
  }

  async saveExternalData(userId, data) {
    const saved = await SavedExternalData.create({ user: userId, ...data });
    return saved;
  }

  async deleteSavedData(id, userId) {
    const saved = await SavedExternalData.findOneAndDelete({ _id: id, user: userId });
    if (!saved) throw ApiError.notFound('Saved data not found');
    return saved;
  }
}

export default new ItemService();
