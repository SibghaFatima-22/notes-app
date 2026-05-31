const express = require("express");
const router = express.Router();
const Note = require("../models/Note");


// Create Note
router.post("/", async (req, res, next) => {
    try {
        const note = await Note.create(req.body);
        res.status(201).json(note);
    } catch (error) {
        next(error);
    }
});


// Get All Notes
router.get("/", async (req, res, next) => {
    try {

        const search = req.query.search;

        let notes;

        if (search) {
            notes = await Note.find({
                title: { $regex: search, $options: "i" }
            });
        } else {
            notes = await Note.find();
        }

        res.json(notes);

    } catch (error) {
        next(error);
    }
});


// Get One Note
router.get("/:id", async (req, res, next) => {
    try {

        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note Not Found"
            });
        }

        res.json(note);

    } catch (error) {
        next(error);
    }
});


// Update Note
router.put("/:id", async (req, res, next) => {
    try {

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note Not Found"
            });
        }

        res.json(note);

    } catch (error) {
        next(error);
    }
});


// TOGGLE COMPLETE (NEW)
router.put("/:id/toggle", async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.completed = !note.completed;

    await note.save();

    res.json(note);
  } catch (error) {
    next(error);
  }
});


// Delete Note
router.delete("/:id", async (req, res, next) => {
    try {

        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note Not Found"
            });
        }

        res.json({
            message: "Note Deleted"
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;