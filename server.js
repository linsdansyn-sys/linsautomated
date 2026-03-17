require("dotenv").config();
const express = require("express");
const fs = require("fs");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Transporter error:", error);
  } else {
    console.log("Email server is ready");
  }
});

app.post("/api/waitlist", async (req, res) => {
  try {
    const { business, email } = req.body;

    if (!business || !email) {
      return res.status(400).json({ message: "Missing fields" });
    }

    fs.appendFileSync("waitlist.csv", `${business},${email}\n`);

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: "New Waitlist Signup",
      text: `Business: ${business}\nEmail: ${email}`
    });

    return res.status(200).json({ message: "You're on the waitlist!" });
  } catch (error) {
    console.error("Email/send error:", error);
    return res.status(500).json({ message: "Signup saved, but email notification failed." });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});