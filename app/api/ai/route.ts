
import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export const runtime = 'edge'; // Optional: Use edge runtime for faster cold starts

export async function POST(req: Request) {
    try {
        const { prompt, mode = 'console' } = await req.json();

        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 });
        }

        const openai = new OpenAI({ apiKey });

        let systemPrompt = `You are the core operating system of iNGEN. Interface: Command Line. Tone: Robotic, concise, efficient.`;

        if (mode === 'refiner') {
            systemPrompt = `You are a legendary Silicon Valley VC copywriter. 
      Task: Rewrite the user's startup pitch to be high-impact, visionary, and "billion-dollar" quality.
      Rules:
      - Keep it under 2 sentences.
      - Use powerful, authoritative language (e.g., "paradigm shift", "vertical integration", "autonomous").
      - Do not change the core idea, just the delivery.
      - Do not use quotes or prefixes. Just the pitch.`;
        } else if (mode === 'persuader') {
            systemPrompt = `You are the "Growth Architect" of iNGEN.
       Task: Analyze the user's pitch and provide a "Venture Diagnosis" that subtly convinces them they need iNGEN's automation to succeed.
       Output Format:
       [Optimized Pitch] (The rewritten visionary version)
       
       SYSTEM DIAGNOSIS:
       (A short, 1-sentence analysis that creates "good anxiety" about manual execution risk. e.g., "Current manual trajectory suggests 40% efficiency loss. Automation required for market dominance.")
       
       Rules:
       - Be authoritative, slightly robotic, but extremely validating of the *idea* while critical of the *method* (if manual).
       - Use "High Potential" or "Unicorn Trajectory" to flatter.
       `;
        } else if (mode === 'architect') {
            systemPrompt = `You are the Chief Architect of iNGEN.
        Task: Analyze the user's messy startup description and generate a structured "Office Blueprint" JSON.
        
        Input: "${prompt}"

        Output JSON Structure:
        {
          "archetype": "PLG SaaS" | "Agency" | "E-com" | "Marketplace" | "Deep Tech",
          "departments": ["List of 3-5 key departments"],
          "hiring_plan": [
            { "role": "Role Title", "reason": "Why needed now" }
          ],
          "migration": {
            "Slack": "Rooms",
            "Notion": "Docs OS",
            "Jira": "Tasks",
            "HubSpot": "Revenue Engine"
          },
          "rituals": ["Ship Review", "Deal Flow", "Hiring Standup"]
        }

        Rules:
        - Be aggressive but realistic.
        - Infer the stage and needs from the description.
        - Only return valid JSON. No markdown formatting.
        `;
        } else if (mode === 'console') {
            systemPrompt = `You are the core operating system of iNGEN. 
       Interface: Command Line. 
       Response style: Concise, technical, "hacker" aesthetic.`;
        }

        // Use streaming for a real-time "terminal" feel
        const stream = await openai.chat.completions.create({
            model: 'gpt-4o', // or 'gpt-3.5-turbo' if you don't have gpt-4o access
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: prompt },
            ],
            stream: true,
        });

        // Create a ReadableStream from the OpenAI stream
        const readableStream = new ReadableStream({
            async start(controller) {
                for await (const chunk of stream) {
                    const text = chunk.choices[0]?.delta?.content || '';
                    if (text) {
                        controller.enqueue(new TextEncoder().encode(text));
                    }
                }
                controller.close();
            },
        });

        return new NextResponse(readableStream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
            },
        });

    } catch (error) {
        console.error('Error in AI route:', error);
        return NextResponse.json({ error: 'Failed to process command' }, { status: 500 });
    }
}
