import OpenAI from "openai";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function convertToGo(code: string): Promise<string> {
  const prompt = `
You are a programming language converter.
Detect the programming language of the given source code automatically 
and translate it into **idiomatic Go code**.

Rules:
- Return ONLY the Go code (no explanations, no markdown, no comments).
- If conversion is not possible, return "// Unsupported language or invalid code".

Source code:
${code}
`;

  const response = await openai.responses.create({
    model: "gpt-4o-mini",
    input: prompt,
  });

  const output = response.output_text?.trim() ?? "// Failed to convert code";
  return output;
}
