import express from "express";
import path from "path";
import { inputCleaner, inputValidator } from "./middleware.js";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.redirect("/form");
});

app.get("/form", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "public", "index.html"));
});

app.post("/submit", inputCleaner, inputValidator, (req, res) => {
  const { username, comment } = req.body;
  res.json({ username, comment });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});