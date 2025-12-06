const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
  const genAI = new GoogleGenerativeAI("AIzaSyCdp14rLNHZZy7TblyBV7I-FlUi49zy5ww");
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const result = await model.generateContent("What is date today");
  console.log(result.response.text());
}

main();
