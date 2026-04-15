import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { supabase } from '@/lib/supabase';
import path from 'path';
import fs from 'fs';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, whatsapp, email, requirements, attachments } = body;

    if ((!whatsapp && !email) || !requirements) {
      return NextResponse.json({ error: "Missing required contact or requirements" }, { status: 400 });
    }

    // Get the destination email from settings
    const { data: settings } = await supabase
      .from('settings')
      .select('quote_recipient_email, contact_email')
      .single();

    const recipientEmail = settings?.quote_recipient_email || settings?.contact_email || process.env.SMTP_USER;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://taurussigns.co.za';

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("Nodemailer missing SMTP configuration");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, 
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });

    const messageHtml = `
      <div style="font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; background-color: #0c0c0c; color: #ffffff; padding: 40px 20px;">
        <div style="background-color: #141414; border-radius: 24px; overflow: hidden; border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 30px 60px rgba(0,0,0,0.5);">
          
          <!-- Premium Brand Header -->
          <div style="background: linear-gradient(135deg, #B22222 0%, #800000 100%); padding: 50px 40px; text-align: center; border-bottom: 3px solid #FFD700;">
            <img src="cid:logo" alt="Taurus Signs" style="width: 140px; margin-bottom: 25px;">
            <div style="height: 1px; width: 40px; background-color: rgba(255,255,255,0.3); margin: 0 auto 20px auto;"></div>
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; text-transform: uppercase; letter-spacing: 6px; font-weight: 900; line-height: 1;">Project Brief</h1>
            <p style="color: rgba(255,255,255,0.6); margin: 15px 0 0 0; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px;">Inquiry Received: ${dateStr} at ${timeStr}</p>
          </div>

          <!-- Insight Sections -->
          <div style="padding: 40px;">
            
            <!-- Section 1: Lead Identity -->
            <div style="margin-bottom: 45px;">
              <div style="display: flex; align-items: center; margin-bottom: 20px;">
                <div style="width: 4px; height: 16px; background-color: #B22222; margin-right: 12px;"></div>
                <h3 style="color: #ffffff; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; margin: 0;">Lead Identity</h3>
              </div>
              
              <div style="background-color: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 10px 0; color: #666666; font-size: 11px; font-weight: 800; width: 140px; text-transform: uppercase; letter-spacing: 1px;">Customer Name</td>
                    <td style="padding: 10px 0; color: #ffffff; font-size: 15px; font-weight: 600;">${name || 'Anonymous Lead'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #666666; font-size: 11px; font-weight: 800; width: 140px; text-transform: uppercase; letter-spacing: 1px;">WhatsApp Link</td>
                    <td style="padding: 10px 0;">
                      ${whatsapp ? `<a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}" style="color: #25D366; text-decoration: none; font-size: 15px; font-weight: 700;">Click to Chat (${whatsapp})</a>` : '<span style="color: #444;">Not Provided</span>'}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #666666; font-size: 11px; font-weight: 800; width: 140px; text-transform: uppercase; letter-spacing: 1px;">Email Address</td>
                    <td style="padding: 10px 0; color: #ffffff; font-size: 15px; font-weight: 600;">${email || 'Not Provided'}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Section 2: Requirements -->
            <div style="margin-bottom: 45px;">
              <div style="display: flex; align-items: center; margin-bottom: 20px;">
                <div style="width: 4px; height: 16px; background-color: #B22222; margin-right: 12px;"></div>
                <h3 style="color: #ffffff; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; margin: 0;">Project Vision</h3>
              </div>
              <div style="background-color: rgba(178, 34, 34, 0.05); border-left: 4px solid #B22222; padding: 30px; border-radius: 4px 16px 16px 4px;">
                <p style="color: #dddddd; font-size: 15px; line-height: 1.8; margin: 0; font-style: italic; white-space: pre-wrap;">"${requirements}"</p>
              </div>
            </div>

            <!-- Section 3: Attachments -->
            ${attachments && attachments.length > 0 ? `
              <div>
                <div style="display: flex; align-items: center; margin-bottom: 20px;">
                  <div style="width: 4px; height: 16px; background-color: #B22222; margin-right: 12px;"></div>
                  <h3 style="color: #ffffff; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; margin: 0;">Media Assets (${attachments.length})</h3>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 15px;">
                    ${attachments.map((file: any) => `
                        <a href="${file.url}" style="display: block; width: 100%; padding: 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; color: #ffffff; text-decoration: none; margin-bottom: 12px; transition: background 0.2s ease;">
                            <table style="width: 100%;">
                                <tr>
                                    <td style="width: 30px; font-size: 20px;">📎</td>
                                    <td>
                                        <div style="font-size: 13px; font-weight: 700;">${file.name}</div>
                                        <div style="font-size: 10px; color: #B22222; text-transform: uppercase; font-weight: 800; margin-top: 4px;">Download Asset</div>
                                    </td>
                                </tr>
                            </table>
                        </a>
                    `).join('')}
                </div>
                <p style="font-size: 9px; color: #555555; margin-top: 20px; text-align: center; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">Cloud Storage Expiry: 7 Days</p>
              </div>
            ` : ''}
          </div>

          <!-- Bottom Branding -->
          <div style="background-color: #0c0c0c; padding: 30px; text-align: center; border-top: 1px solid rgba(255,255,255,0.05);">
            <p style="color: #444444; margin: 0; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 2px;">Taurus Signs | Crafting Signage Excellence</p>
            <p style="color: #222222; margin: 10px 0 0 0; font-size: 8px; font-weight: 600;">CONFIDENTIAL INQUIRY RECORD</p>
          </div>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"Taurus Online Inquiry" <${process.env.SMTP_USER}>`, 
      to: recipientEmail, 
      subject: `Project Brief: ${name || whatsapp || email}`, 
      html: messageHtml,
      attachments: [
        {
          filename: 'logo.png',
          path: path.join(process.cwd(), 'public', 'images', 'logo.png'),
          cid: 'logo'
        }
      ]
    });

    console.log("Message sent: %s", info.messageId);

    // --- PASSIVE CLEANUP (Delete files older than 7 Days) ---
    try {
        const { data: files } = await supabase.storage.from('assets').list('quotes');
        if (files && files.length > 0) {
            const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            const filesToDelete = files
                .filter(f => f.created_at && new Date(f.created_at) < sevenDaysAgo)
                .map(f => `quotes/${f.name}`);
            
            if (filesToDelete.length > 0) {
                await supabase.storage.from('assets').remove(filesToDelete);
                console.log(`Cleaned up ${filesToDelete.length} expired attachments.`);
            }
        }
    } catch (cleanupErr) {
        console.error("Cleanup Error:", cleanupErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
