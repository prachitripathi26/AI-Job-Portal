import express from "express";
import Job from "../models/Job.js";

const router = express.Router();

router.post("/match", async (req, res) => {
  const { skills } = req.body;

  try {
    const jobs = await Job.find();

    const matchedJobs = jobs.map(job => {
      let matchCount = 0;

      skills.forEach(skill => {
        if (
          job.description &&
          job.description.toLowerCase().includes(skill.toLowerCase())
        ) {
          matchCount++;
        }
      });

      const matchScore = Math.round((matchCount / skills.length) * 100);

      return {
        ...job._doc,
        matchScore
      };
    })
    .filter(job => job.matchScore > 0);   // 👈 ye line add karo

    res.json(matchedJobs);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;