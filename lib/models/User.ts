import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  email:        { type: String, required: true, unique: true },
  password:     { type: String, required: true },
  name:         { type: String },
  role:         { type: String, default: 'user' },
  // Resume raw text
  resumeText:   { type: String, default: '' },
  // AI-extracted resume intelligence — stored for every AI chat call
  skills:       { type: [String], default: [] },
  experience:   { type: String, default: '' },       // e.g. "2 years"
  totalYears:   { type: Number, default: 0 },
  jobTitles:    { type: [String], default: [] },      // e.g. ["SDE-1", "Backend Intern"]
  companies:    { type: [String], default: [] },      // e.g. ["Razorpay", "Infosys"]
  education:    { type: String, default: '' },        // e.g. "B.Tech CSE, BITS Pilani"
  techStack:    { type: [String], default: [] },      // primary stack concise list
  summary:      { type: String, default: '' },        // 2-line AI summary of the candidate
  highestOffer: { type: String, default: '' },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', userSchema);
