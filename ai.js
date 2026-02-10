const axios = require('axios');

async function askAI(question) {

  const url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="
  + process.env.GEMINI_API_KEY;

  const body = {
    contents: [
      {
        parts: [
          { text: question + ". Answer in ONE word only." }
        ]
      }
    ]
  };

  const res = await axios.post(url, body);

  return res.data.candidates[0].content.parts[0].text.trim();
}

module.exports = { askAI };
