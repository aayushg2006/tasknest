const { VertexAI } = require("@google-cloud/vertexai");

exports.suggestDescription = async (req, res) => {
  try {
    const { title } = req.body;
    const vertexAI = new VertexAI({
      project: process.env.GOOGLE_PROJECT_ID,
      location: process.env.GOOGLE_LOCATION,
    });

    const generativeModel = vertexAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `Provide a short, professional and brief 1-line description for a task titled: "${title}".`;
    const result = await generativeModel.generateContent(prompt);
    const response = await result.response;
    const text = response.candidates[0].content.parts[0].text;

    res.json({ suggestion: text });
  } catch (error) {
    console.error("Vertex AI Error:", error);
    res.status(500).json({ message: "AI Suggestion Error", error: error.message });
  }
};