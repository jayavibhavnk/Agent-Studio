import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { config, baseCode } = body;

    const prompt = `You are an expert AI engineer. Given this agent crew configuration and base code, enhance the code with best practices, better error handling, and helpful comments. Keep the same structure but make it production-ready.

Configuration:
- Framework: ${config.framework}
- Crew Name: ${config.name}
- Process: ${config.process}
- Agents: ${config.agents.map((a: { name: string; role: string }) => a.name + " (" + a.role + ")").join(", ")}
- Tasks: ${config.tasks.length} tasks

Base Code:
\`\`\`python
${baseCode}
\`\`\`

Return ONLY the enhanced Python code, no markdown fences.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 4000,
    });

    const enhancedCode = completion.choices[0]?.message?.content ?? baseCode;

    return NextResponse.json({ code: enhancedCode });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate enhanced code", fallback: true },
      { status: 500 }
    );
  }
}
