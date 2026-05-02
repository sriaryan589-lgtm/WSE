const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// CREATE
router.post("/", async (req, res) => {
  const ticket = new Ticket(req.body);
  await ticket.save();
  res.json({ success: true });
});

// READ ALL
router.get("/", async (req, res) => {
  const tickets = await Ticket.find().sort({ createdAt: -1 });
  res.json(tickets);
});

// UPDATE
router.put("/:id", async (req, res) => {
  await Ticket.findByIdAndUpdate(req.params.id, req.body);
  res.json({ success: true });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;