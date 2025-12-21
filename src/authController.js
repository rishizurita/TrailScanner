import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./user.js";

const SECRET = "SUPER_SECRET_KEY"; // use .env in production

export const signup = async (req, res) => {
  try {
    const { firstName, lastName, birthday, idNumber, contact, password } = req.body;

    const existingUser = await User.findOne({ idNumber });
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ firstName, lastName, birthday, idNumber, contact, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "7d" });

    // ✅ Return both token and user details
    res.json({
      message: "User created successfully",
      token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        birthday: user.birthday,
        idNumber: user.idNumber,
        contact: user.contact,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { idNumber, password } = req.body;
    console.log("Login attempt for idNumber:", idNumber);
    const user = await User.findOne({ idNumber });
    if (!user) {
      console.log("User not found for idNumber:", idNumber);
      return res.status(400).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "7d" });

    // ✅ Return both token and user details
    res.json({
      token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        birthday: user.birthday,
        idNumber: user.idNumber,
        contact: user.contact,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserByIdNumber = async (req, res) => {
  try {
    const { idNumber } = req.params;
    const user = await User.findOne({ idNumber }).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
