import mongoose, { Schema } from 'mongoose';

const messageSchema = new Schema({
  id:        { type: String, required: true },
  role:      { type: String, enum: ['user', 'assistant', 'system'], required: true },
  content:   { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}, { _id: false });

const conversationSchema = new Schema({
  conversationId: { type: String, required: true },   // uuid / timestamp-based
  title:          { type: String, default: 'Untitled Chat' }, // first user message (truncated)
  messages:       [messageSchema],
  updatedAt:      { type: Date, default: Date.now }
}, { _id: false });

const chatHistorySchema = new Schema({
  userId:        { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  conversations: { type: [conversationSchema], default: [] },
}, { timestamps: true });


export const ChatHistory = mongoose.models.ChatHistory || mongoose.model('ChatHistory', chatHistorySchema);
