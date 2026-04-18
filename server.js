const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

/* =========================
   MongoDB Atlas Connection
========================= */
mongoose.connect("mongodb+srv://hamza3112:2552gfhgf11%2A3rd@cluster0.bgdlcz9.mongodb.net/internDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("DB Error:", err));

/* =========================
   Schema
========================= */
const internSchema = new mongoose.Schema({
    name: String,
    email: String,
    department: String,
    task: String,
    status: String,
    feedback: String
});

const Intern = mongoose.model("Intern", internSchema);

/* =========================
   CREATE
========================= */
app.post("/interns", async (req, res) => {
    try {
        const intern = new Intern(req.body);
        await intern.save();
        res.json(intern);
    } catch (err) {
        res.status(500).json(err);
    }
});

/* =========================
   READ
========================= */
app.get("/interns", async (req, res) => {
    const data = await Intern.find();
    res.json(data);
});

/* =========================
   UPDATE (status only)
========================= */
app.put("/interns/:id", async (req, res) => {
    const updated = await Intern.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});

/* =========================
   DELETE
========================= */
app.delete("/interns/:id", async (req, res) => {
    await Intern.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

/* =========================
   SERVER
========================= */
app.listen(5000, () => {
    console.log("Server running on port 5000");
});