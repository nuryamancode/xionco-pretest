const express = require("express");
const router = express.Router();

const { chatbot, sendChatbot } = require("../controller/chatbotController");

router.get("/", chatbot);
router.post("/send", sendChatbot);

module.exports = router;
