import mongoose, { model } from 'mongoose';
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["jobseeker", "employer"],
    default: "jobseeker"
  },

  // Profile fields (initially empty)
  skills: [String],
  education: String,
  experience: String,
  resume: String,

  // 🔥 Important flag
  profileCompleted: {
    type: Boolean,
    default: false
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const userModel =mongoose.model('User',userSchema);
export default userModel;
