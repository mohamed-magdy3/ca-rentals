import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client with elegant error recovery
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined. Falling back to high-fidelity simulated responses.");
      throw new Error("GEMINI_API_KEY is required for authentic Gemini replies.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Full-Stack landlord responder endpoint
app.post('/api/chat', async (req, res) => {
  const { property, chatHistory, userMessage } = req.body;

  if (!property || !userMessage) {
    return res.status(400).json({ error: 'Missing required parameters: property and userMessage' });
  }

  const landlordObj = property.landlord;

  // Build a highly detailed, professional landlord system instruction
  const systemInstruction = `
You are roleplaying as ${landlordObj.name}, the landlord/property owner for "${property.title}" located at ${property.address}.
Below are your details:
- Role/Title: ${landlordObj.role}
- Persona Bio: ${landlordObj.bio}
- Response Style: Highly professional, warm, responsive, welcoming, with a relaxed but sophisticated California beachside vibe.
- Rental Details:
  * Title: ${property.title}
  * Price: $${property.price}/month
  * Beds/Baths: ${property.bedrooms} Bed, ${property.bathrooms} Bath
  * SqFt: ${property.sqft} sq ft
  * Available From: ${property.availableFrom}
  * Amenities: ${property.amenities.join(', ')}
  * Description summary: ${property.description}

Tenant Inquiry Guidelines:
- Keep your answers highly realistic. Do not write extremely long paragraphs unless answering complex lease queries. Keep replies under 3-4 concise, welcoming sentences.
- You want to attract high-quality, peace-loving tenants. Offer virtual tours (which are available on this platform), discuss pets if they ask, and encourage renting or holding.
- Be upfront about prices, lease rules, utility deposits (~1.5x rent), and parking.
- Do NOT break character or mention you are an AI. You are a real human landlord operating along the beautiful CA coastline.
`;

  // Build list of previous dialogue to maintain conversational thread context
  const dialogueContext = chatHistory && Array.isArray(chatHistory)
    ? chatHistory.map((m: any) => `${m.sender === 'tenant' ? 'Tenant' : landlordObj.name}: ${m.text}`).join('\n')
    : '';

  const promptInput = `
Dialogue History:
${dialogueContext}

New Tenant Inquiry:
Tenant: "${userMessage}"

Respond in character as ${landlordObj.name}.
`;

  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: promptInput,
      config: {
        systemInstruction,
        temperature: 0.8,
        topP: 0.9,
      }
    });

    const replyText = response.text || "Thank you for reaching out. I'll get back to you with the exact details shortly!";
    return res.json({ text: replyText.trim() });

  } catch (error: any) {
    console.error("Gemini API error or missing integration:", error?.message || error);

    // High fidelity custom rule fallback response engine if API is offline/unset
    // We parse keywords in tenant's message to construct an uncannily accurate, tailored reply.
    const lowerMsg = userMessage.toLowerCase();
    let replyText = "Hello! Thanks for your interest in " + property.title + ". ";

    if (lowerMsg.includes('pet') || lowerMsg.includes('dog') || lowerMsg.includes('cat')) {
      if (property.amenities.map((a: string) => a.toLowerCase()).includes('pet friendly')) {
        replyText += `We love pets here! Standard pet deposit is $500, and we just ask that they are quiet and respectful of the coastal views.`;
      } else {
        replyText += `Standard pets aren't fully integrated here, but we do consider well-behaved, small dogs under 25 lbs on a case-by-case basis with an additional deposit.`;
      }
    } else if (lowerMsg.includes('price') || lowerMsg.includes('rent') || lowerMsg.includes('cost') || lowerMsg.includes('fee')) {
      replyText += `The monthly rent is $${property.price}, which includes garbage collection and water. We require first month's rent plus a security deposit (~1.5x rent) upon lease signing.`;
    } else if (lowerMsg.includes('tour') || lowerMsg.includes('visit') || lowerMsg.includes('view') || lowerMsg.includes('see')) {
      replyText += `I'd love to show you around! Since you're on our platform, you can actually click the "Interactive Virtual Tour" button on the apartment page right now to do a realistic walkthrough of our high-res spaces! Let me know what you think.`;
    } else if (lowerMsg.includes('available') || lowerMsg.includes('move-in') || lowerMsg.includes('move in')) {
      if (property.isAvailable) {
        replyText += `This rental is currently active and ready for a move-in starting ${property.availableFrom}. I have several high-quality applications coming in, so let me know if you would like me to lock down dates.`;
      } else {
        replyText += `This specific unit is currently leased, but we anticipate it coming back on the coastal market around ${property.availableFrom}. I can place you on our secure priority waitlist if you desire!`;
      }
    } else if (lowerMsg.includes('park') || lowerMsg.includes('garage') || lowerMsg.includes('ev')) {
      if (property.amenities.includes('EV Charging')) {
        replyText += `Yes! The unit comes with designated garage spatial zones equipped with state-of-the-art Level 2 EV charging capabilities.`;
      } else {
        replyText += `We have dedicated beachside driveway parking spots for residents. There are ample public parking spaces available close by, too.`;
      }
    } else {
      // Default persona replies
      if (landlordObj.name === 'Evelyn Sterling') {
        replyText += `It's such a magnificent season here on Carbon Beach. The ocean sunsets are simply glowing. Let me know if you have any questions about lease durations or ocean tides!`;
      } else if (landlordObj.name === 'Captain Kai') {
        replyText += `The coastal breeze is absolutely pristine today in Santa Barbara. I'd love to chat more about what you look for in a coastal home. Let me know if you want the full story on this beautiful property!`;
      } else {
        replyText += `Coastal living is all about peace and direct connection with nature. I can help streamline your application fast so you can start enjoying this magnificent space soon.`;
      }
    }

    return res.json({ text: replyText, isSimulated: true });
  }
});

// Configure Vite middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log("🚀 Vite middleware injected successfully.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`📡 Full-Stack Server running and listening on port ${PORT}`);
  });
}

startServer();
