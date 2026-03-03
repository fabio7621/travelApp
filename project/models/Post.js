const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  images: {
    type: [String],
    validate: {
      validator: (arr) => arr.length <= 5,
      message: 'images can contain at most 5 items',
    },
    default: [],
  },
  menu_images: {
    type: [String],
    default: [],
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 1,
  },
  location_name: {
    type: String,
    trim: true,
    default: '',
  },
  address: {
    type: String,
    trim: true,
    default: '',
  },
  lat: {
    type: Number,
    default: null,
  },
  lng: {
    type: Number,
    default: null,
  },
  tags: {
    type: [String],
    default: [],
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

PostSchema.pre('save', function updateTimestamp(next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Post', PostSchema);
