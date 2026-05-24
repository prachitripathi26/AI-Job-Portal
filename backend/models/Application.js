import mongoose from "mongoose";
// mongoose import kiya schema banane ke liye

const applicationSchema = new mongoose.Schema({

  userId: {
    type: String
  },
  // user ka id store karne ke liye

  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job"
  }
  // job ka ObjectId store karne aur Job model se link karne ke liye

});

const Application = mongoose.model("Application", applicationSchema);
// Application model create kiya

export default Application;
// model export kiya