import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'https://api.blackbox.ai',
  apiKey: 'S2B3THAN50WE', // Replace with your actual key
});

// To "test" if it works (the equivalent of activating):
async function testConnection() {
  const response = await client.chat.completions.create({
    model: "blackboxai/pro",
    messages: [{ role: "user", content: "Hello!" }],
  });
  console.log("SDK is active and working!");
}