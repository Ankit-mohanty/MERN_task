import mongoose from 'mongoose';

const savedExternalDataSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    source: {
      type: String,
      required: true,
      enum: ['github', 'weather', 'news'],
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    summary: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    url: {
      type: String,
      default: null,
    },
    thumbnail: {
      type: String,
      default: null,
    },
    rawData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    tags: [{ type: String, trim: true, lowercase: true }],
    notes: {
      type: String,
      maxlength: 1000,
      default: '',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

savedExternalDataSchema.index({ user: 1, source: 1, createdAt: -1 });

const SavedExternalData = mongoose.model('SavedExternalData', savedExternalDataSchema);
export default SavedExternalData;
