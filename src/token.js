import jwt from 'jsonwebtoken';

const SECRET = "SUPER_SECRET_KEY"; // ⚠️ move to .env in production

export const generateToken = (payload) => {
  return jwt.sign(payload, SECRET, { expiresIn: "1h" });
};

export const verifyToken = (token) => {
  return jwt.verify(token, SECRET);
};