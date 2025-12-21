import jwt from "jsonwebtoken";
import Event from "./event.js";

export const createEvent = async (req, res) => {
  try {
    const { name, date, place } = req.body;
    console.log("Creating event:", { name, date, place });
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET || "SUPER_SECRET_KEY");
    const event = new Event({ name, date, place, userId: decoded.id, members: [] });
    await event.save();
    console.log("Event saved:", event);

    res.json({ message: "Event created successfully", event });
  } catch (err) {
    console.error("Error creating event:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getUserEvents = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET || "SUPER_SECRET_KEY");
    const events = await Event.find({ userId: decoded.id });
    console.log("User events:", events);

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getEvent = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET || "SUPER_SECRET_KEY");
    const event = await Event.findOne({ _id: req.params.id, userId: decoded.id });
    if (!event) return res.status(404).json({ error: "Event not found" });

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addMember = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET || "SUPER_SECRET_KEY");
    const { member } = req.body;

    // ✅ Use $addToSet instead of $push
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, userId: decoded.id },
      { $addToSet: { members: member } }, // prevents duplicates
      { new: true }
    );

    if (!event) return res.status(404).json({ error: "Event not found" });

    res.json({ message: "Member added successfully", event });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};