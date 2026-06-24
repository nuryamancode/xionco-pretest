const chatbot = (req, res) => {
  try {
    res.render("chatbot");
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat menampilkan chatbot");
  }
};

const sendChatbot = async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${process.env.API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: message,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Tidak ada jawaban.";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      reply: "Error: " + err.message,
    });
  }
};

module.exports = {
  chatbot,
  sendChatbot
};

