 const express = require("express");
 const mongoose = require("mongoose");
 const path = require("path");
 const cors = require("cors");

 const app = express();

 // Middleware
 app.use(cors());
 app.use(express.json());
 app.use(express.urlencoded({ extended: true }));
 app.use(express.static(path.join(__dirname, "public"))); // Serve static files

 //  Serve index.html for root route
 app.get("/", (req, res) => {
   res.sendFile(path.join(__dirname, "public", "index.html"));
 });

 //  MongoDB Connection
 const username = "lokendra";
 const password = encodeURIComponent("lokendra");
 const cluster = "cluster0.aa87a24";
 const dbName = "testdb";

 const mongoUri = `mongodb+srv://${username}:${password}@${cluster}.mongodb.net/${dbName}?retryWrites=true&w=majority`;

 mongoose
   .connect(mongoUri)
   .then(() => console.log(" MongoDB connected successfully"))
   .catch((err) => console.error("❌ MongoDB connection error:", err));

 //  Schema
 const contactSchema = new mongoose.Schema({
   name: String,
   email: String,
   message: String,
   createdAt: { type: Date, default: Date.now },
 });
 const Contact = mongoose.model("Contact", contactSchema);

 //  API Route
 app.post("/submit", async (req, res) => {
   try {
     const { name, email, message } = req.body;
     if (!name || !email || !message) {
       return res
         .status(400)
         .json({ success: false, message: "All fields are required." });
     }

     await new Contact({ name, email, message }).save();
     console.log("📩 New form entry saved:", { name, email, message });
     res.status(200).json({ success: true, message: "Form submitted successfully!" });
   } catch (err) {
     console.error("❌ Error submitting form:", err);
     res.status(500).json({ success: false, message: "Server error." });
   }
 });

 //  Start server
 const PORT = process.env.PORT || 3000;
 app.listen(PORT, () =>
   console.log(`🚀 Server running on http://localhost:${PORT}`)
 );