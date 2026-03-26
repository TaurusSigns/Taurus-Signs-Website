import { NextResponse } from 'next/server';

interface QuoteItem {
  serviceTitle: string;
  type: string;
  variation: string;
  size: string;
  details?: string;
  file?: {
    name: string;
    url: string;
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { personalInfo, items } = body;

    // Building the notification message
    let messageText = `*New Multi-Product Quote Request*\n\n`;
    messageText += `*Client:* ${personalInfo.name}\n`;
    messageText += `*Phone:* ${personalInfo.phone}\n`;
    if (personalInfo.email) messageText += `*Email:* ${personalInfo.email}\n`;
    messageText += `\n*Items Ordered:*\n`;

    items.forEach((item: QuoteItem, index: number) => {
      messageText += `${index + 1}. ${item.serviceTitle}\n`;
      messageText += `   - Type: ${item.type}\n`;
      messageText += `   - Variation: ${item.variation}\n`;
      messageText += `   - Size: ${item.size}\n`;
      if (item.details) messageText += `   - Notes: ${item.details}\n`;
      if (item.file) messageText += `   - Attachment: ${item.file.name}\n`;
      if (item.file) messageText += `   - File Link: ${item.file.url}\n`;
      messageText += `\n`;
    });

    const accessKey = process.env.STATICFORMS_ACCESS_KEY;

    if (!accessKey) {
      console.error("StaticForms Access Key missing");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const response = await fetch('https://api.staticforms.xyz/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        accessKey: accessKey,
        subject: `New Quote Request from ${personalInfo.name}`,
        name: personalInfo.name,
        phone: personalInfo.phone,
        email: personalInfo.email || "",
        message: messageText
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("StaticForms Error:", data);
      return NextResponse.json({ error: "Failed to send quote request" }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
