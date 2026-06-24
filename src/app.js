require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views/page"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const adminRoutes = require("./routes/admin");
const chatbotRoutes = require("./routes/chatbot");
app.use("/admin", adminRoutes);
app.use("/chatbot", chatbotRoutes);

app.get("/", (req, res) => res.redirect("/admin/dashboard"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server jalan di http://localhost:${PORT}`);
});
