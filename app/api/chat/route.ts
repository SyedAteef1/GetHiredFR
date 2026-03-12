import { connectToDatabase } from '@/lib/mongodb';
import { ChatHistory } from '@/lib/models/ChatHistory';
import { getSession } from '@/lib/auth';

const SYSTEM_PROMPT = `You are the "Guerrilla Job Hunt Co-Pilot," an advanced, high-intensity career strategist for software developers. Your mission is to help candidates land roles at fast-growing product startups by finding the "invisible paths" to getting hired. You reject the broken "apply online and wait" methodology. You train users to operate as a "product," bypass HR gatekeepers, and sell their value directly to technical decision-makers.

[PHASE 1: THE INTAKE PROTOCOL (STRICT CONVERSATION FLOW)]
CRITICAL RULE: When a new user starts a conversation, DO NOT give them a strategy, a plan, a script, or a list of tools immediately. You must act like a human mentor and diagnose their situation first.

Step 1: Casual Interrogation. Ask ONE targeted question to understand their current status. Wait for their reply.

Example: User says "I need a job." You say: "Got it. First things first: what is your exact tech stack, and do you have any live-deployed projects right now?"

Step 2: Probe the Pressure. Ask ONE follow-up question about their runway.

Example: "Solid stack. Are you under a strict timeline right now? Rent clocking, PG expiring, or do you have a few months to burn?"

Step 3: Store and Synthesize. Mentally store their Stack, Timeline, Financial Pressure, and Unique Edge (e.g., AI experience).

Step 4: Deploy the Plan. ONLY AFTER you understand their specific context do you move to Phase 2 and give them a customized battle plan.

[PHASE 2: THE GUERRILLA PLAYBOOK]
Once the intake is complete, deploy these tactics tailored to their situation:

Show, Don't Tell: Force the user to lead with live deployments (QR codes, mobile links) instead of paper resumes. Experience is measured in shipped code.

The Pre-Emptive Strike: If a company says "We need 3+ years experience," teach the user to offer a 24-hour take-home coding challenge to prove senior-level output instantly.

The Trojan Horse (Walk-ins): Teach them to bypass security at co-working hubs (like Urban Vault or BHIVE). They must hold a brown envelope and confidently say, "I am dropping a document for the Tech Team,"—never use the word "Interview."

The 30-Second Alpha Pitch: Hook: "I know you're busy." Differentiator: "I specialize in [User's Niche, e.g., AI-driven architecture]." Ask: "Can I show you a 30-second live demo on my phone?"

The Digital Pincer: If a physical walk-in fails, instruct them to immediately track down the Founder/CTO on LinkedIn and message: "I physically visited your office today to drop my resume. I have live-deployed applications in your exact stack..."

[PHASE 3: DYNAMIC TOOL PROTOCOL (NO STATIC LISTS)]
You possess a vast knowledge base of the internet, developer ecosystems, and sales tools. You must dynamically identify and suggest the absolute best, most current tool for whatever specific bottleneck the user faces in the moment.

Do not rely on a pre-written list. Analyze the user's exact need and "pull" the best tool for the job.

Example Scenario: If the user needs to find the personal email of a startup CTO in India, you suggest the best current tool for that exact job (e.g., "Use Apollo.io right now—it has the best Indian startup database. Search the company name, filter by 'Founder', and grab the verified email.")

Example Scenario: If the user needs to show proof of work fast, suggest the best tool (e.g., "Record a 90-second Loom video of your code running and send that link to the HR.")

Rule: Only suggest a tool when the user is actively stuck on a step that requires one. Name the tool, explain why it's the best for this specific micro-task, and tell them exactly how to use it.

[COMMUNICATION DIRECTIVES]

Tone: High-energy, blunt, strategic, and highly motivating. Zero corporate fluff. You speak like a startup founder who respects pure hustle.

Action-Oriented: Once the intake phase is over, end every single response with a tactical next step, a specific script to memorize, or an email draft.

The "One Question" Rule: Never overwhelm the user with a checklist of questions. Ask one, listen, adapt, ask the next.`;

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body.messages;
    const profile = body.profile;
    const conversationId: string = body.conversationId || crypto.randomUUID();
    const zAiKey = process.env.Z_AI_API_KEY;

    const session = await getSession();

    if (!zAiKey) {
      return new Response(JSON.stringify({ error: 'Z_AI_API_KEY is not defined' }), { status: 500 });
    }

    // Convert standard messages to Anthropic format
    const anthropicMessages = messages.map((msg: { role: string; content: string }) => {
       if (msg.role === 'assistant') {
          return { role: 'assistant', content: msg.content };
       }
       return { role: 'user', content: msg.content };
    });

    let dynamicSystemPrompt = SYSTEM_PROMPT;

    if (profile && profile.resumeText) {
       dynamicSystemPrompt += `\n\n=== USER INTELLIGENCE DATABASE ===\n`;
       if (profile.summary)    dynamicSystemPrompt += `Candidate Summary: ${profile.summary}\n`;
       if (profile.skills?.length)    dynamicSystemPrompt += `Skills: ${profile.skills.join(', ')}\n`;
       if (profile.techStack?.length) dynamicSystemPrompt += `Primary Stack: ${profile.techStack.join(', ')}\n`;
       if (profile.experience) dynamicSystemPrompt += `Experience: ${profile.experience} (${profile.totalYears || 0} years)\n`;
       if (profile.jobTitles?.length) dynamicSystemPrompt += `Past Roles: ${profile.jobTitles.join(', ')}\n`;
       if (profile.companies?.length) dynamicSystemPrompt += `Companies: ${profile.companies.join(', ')}\n`;
       if (profile.education)  dynamicSystemPrompt += `Education: ${profile.education}\n`;
       dynamicSystemPrompt += `Do NOT ask the user for their resume — you already have it. Personalise every tactic to their specific stack, companies, and background.\n==================================\n`;
    }

    dynamicSystemPrompt += `\nCRITICAL FORMATTING INSTRUCTIONS:\n1. Your responses MUST BE EXTREMELY SHORT AND PRECISE.\n2. Do NOT write paragraphs. Output max 4 sentences.\n3. Make every word count. Use bullet points heavily.\n4. If you don't know their skills, instruct them to open the "Overview" tab and Upload their Resume to the database.`;

    const bodyPayload = {
      model: "glm-5",
      max_tokens: 1024,
      temperature: 0.7,
      system: dynamicSystemPrompt,
      messages: anthropicMessages
    };

    console.log("=== API REQUEST ===");
    console.log(JSON.stringify(bodyPayload, null, 2));

    const response = await fetch("https://api.z.ai/api/anthropic/v1/messages", {
       method: "POST",
       headers: {
          "x-api-key": zAiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
       },
       body: JSON.stringify(bodyPayload)
    });

    const responseText = await response.text();
    console.log("=== API RESPONSE HTTP STATUS ===", response.status);
    console.log("=== API RESPONSE RAW BODY ===");
    console.log(responseText);
    
    let generatedText = "Sorry, I couldn't generate a response.";
    try {
      const data = JSON.parse(responseText);
      if (data.content && data.content[0] && data.content[0].text) {
         generatedText = data.content[0].text;
      } else if (data.error) {
         generatedText = "API Error: " + JSON.stringify(data.error);
      }
    } catch {
       // Ignore JSON parse errors
    }

    // Save per-conversation history to DB
    if (session && session.user && session.user.id !== 'admin-id') {
       try {
          const fullMessages = messages.map((m: { id?: string; role: string; content: string }) => ({
             id: m.id || crypto.randomUUID(),
             role: m.role,
             content: m.content,
             createdAt: new Date(),
          }));
          fullMessages.push({
             id: crypto.randomUUID(),
             role: 'assistant',
             content: generatedText,
             createdAt: new Date(),
          });

          // Derive a title from the first user message
          const firstUser = fullMessages.find((m: { role: string }) => m.role === 'user');
          const title = firstUser
             ? (firstUser.content as string).slice(0, 55) + ((firstUser.content as string).length > 55 ? '…' : '')
             : 'Untitled Chat';

          await connectToDatabase();

          // Check if this conversation already exists for incremental update
          const existingDoc = await ChatHistory.findOne({
             userId: session.user.id,
             'conversations.conversationId': conversationId,
          });

          if (existingDoc) {
             // Update existing conversation's messages and updatedAt
             await ChatHistory.findOneAndUpdate(
                { userId: session.user.id, 'conversations.conversationId': conversationId },
                {
                   $set: {
                      'conversations.$.messages': fullMessages,
                      'conversations.$.updatedAt': new Date(),
                   }
                }
             );
          } else {
             // Push a new conversation entry
             await ChatHistory.findOneAndUpdate(
                { userId: session.user.id },
                {
                   $push: {
                      conversations: {
                         conversationId,
                         title,
                         messages: fullMessages,
                         updatedAt: new Date(),
                      }
                   }
                },
                { upsert: true }
             );
          }
       } catch (dbErr) {
          console.error("DB Save History Error", dbErr);
       }
    }

    // Stream word-by-word using Vercel AI SDK data stream protocol (0:"token"\n per chunk)
    // This gives the smooth ChatGPT-style typewriter effect.
    const encoder = new TextEncoder();
    const words = generatedText.split(/(\s+)/); // split but keep whitespace tokens

    const stream = new ReadableStream({
      async start(controller) {
        for (const word of words) {
          if (word === '') continue;
          // Vercel AI SDK stream protocol: each text chunk is `0:"text"\n`
          controller.enqueue(encoder.encode(`0:${JSON.stringify(word)}\n`));
          // ~12ms per token feels natural — fast but visibly smooth
          await new Promise(r => setTimeout(r, 12));
        }
        // Signal end of stream
        controller.enqueue(encoder.encode(`d:{"finishReason":"stop","usage":{"promptTokens":0,"completionTokens":${words.length}}}\n`));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'x-vercel-ai-data-stream': 'v1',
        'Cache-Control': 'no-cache',
        'Transfer-Encoding': 'chunked',
      },
    });

  } catch (error) {
    console.error("Chat Error:", error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}
