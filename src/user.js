import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  birthday: String,
  idNumber: { type: String, required: true, unique: true },
  contact: String,
  password: { type: String, required: true },
});

export default mongoose.model("User", userSchema);
