import express from "express";
import Application from "../models/Application.js";

const router = express.Router();

// APPLY JOB
router.post("/", async (req, res) => {
  const { userId, jobId } = req.body;

  const application = new Application({ userId, jobId });
  await application.save();

  res.json({ message: "Applied successfully" });
});

// GET APPLIED JOBS
router.get("/:userId", async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.params.userId
    }).populate("jobId");

    res.json(applications);
  } catch (error) {
    res.status(500).json(error);
  }
});

export default router;