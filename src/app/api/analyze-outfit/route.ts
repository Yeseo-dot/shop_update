import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { image, budget } = await req.json();

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Extract base64 data and media type
    const base64Data = image.split(',')[1];
    const mediaType = image.substring(5, image.indexOf(';'));

    if (!process.env.ANTHROPIC_API_KEY) {
      // Mock data for testing if API key is not set
      const mockItems = {
        items: [
          { type: 'T-shirt', color: 'Black', style: 'Casual', estimatedPrice: 0 },
          { type: 'Pants', color: 'Denim', style: 'Street', estimatedPrice: 0 },
          { type: 'Sneakers', color: 'White', style: 'Sporty', estimatedPrice: 0 }
        ]
      };
      const allocatedBudget = Math.floor(budget / mockItems.items.length);
      mockItems.items.forEach(item => item.estimatedPrice = allocatedBudget);
      return NextResponse.json(mockItems);
    }

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: "You are a fashion expert. Analyze the provided outfit image and extract the key fashion items (clothing, shoes, accessories). For each item, provide the type (e.g., 'jacket', 'pants'), the main color, and a style keyword (e.g., 'casual', 'formal'). You must respond with ONLY a valid JSON object in this format: { \"items\": [{ \"type\": string, \"color\": string, \"style\": string, \"estimatedPrice\": 0 }] }. Do not include any other text.",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType as any,
                data: base64Data,
              },
            },
            {
              type: "text",
              text: `Analyze this image and list the fashion items.`
            }
          ],
        },
      ],
    });

    const contentBlock = response.content.find(c => c.type === 'text');
    const contentText = contentBlock?.type === 'text' ? contentBlock.text : "{}";
    
    // Attempt to parse JSON from the response text
    let parsedData;
    try {
      const jsonStr = contentText.substring(contentText.indexOf('{'), contentText.lastIndexOf('}') + 1);
      parsedData = JSON.parse(jsonStr);
      
      // Calculate budget allocation: total budget / number of items
      if (parsedData.items && parsedData.items.length > 0) {
        const allocatedBudget = Math.floor(budget / parsedData.items.length);
        parsedData.items = parsedData.items.map((item: any) => ({
          ...item,
          estimatedPrice: allocatedBudget
        }));
      }
    } catch (e) {
      console.error("JSON parse error:", e, contentText);
      return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error('Error in analyze-outfit API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
