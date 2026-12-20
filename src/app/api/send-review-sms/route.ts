// src/app/api/send-reviews/route.ts
/**
 * 🎯 API MASTER pentru review-uri - OPTIMIZAT pentru Vercel Cron
 *
 * ✅ Funcționează cu cron-ul tău existent (zilnic la 20:00)
 * ✅ Trimite AMBELE: SMS + Email
 * ✅ Acceptă request-uri de la Vercel Cron fără autentificare
 * ✅ Logging detaliat pentru debugging
 */

import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import twilio from 'twilio';
import sgMail from '@sendgrid/mail';

// Configurare Twilio
const twilioClient = twilio(
  process.env.TWILIO_SID!,
  process.env.TWILIO_TOKEN!
);

// Configurare SendGrid
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const SENDGRID_FROM_EMAIL =
  process.env.SENDGRID_FROM_EMAIL || process.env.EMAIL_FROM_ADDRESS || '';

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
} else {
  console.error('❌ SENDGRID_API_KEY lipsă în variabilele de mediu!');
}

// Link-uri
const REVIEW_LINK =
  process.env.CLINIC_REVIEW_LINK ||
  `https://search.google.com/local/writereview?placeid=ChIJNxs6dpPdN0cRA9MzECpheQs`;
const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=ChIJNxs6dpPdN0cRA9MzECpheQs`;

type PendingReview = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  sent: boolean;
  failed_attempts: number | null;
  review_scheduled_for: string;
};

// Verificare runtime a env vars Neon — nu blocăm build-ul, dar
// oprim execuția clar dacă cineva apelează endpoint-ul fără config corect.
function assertDbEnv() {
  if (!process.env.DATABASE_URL) {
    throw new Error('Lipsește DATABASE_URL în variabilele de mediu.');
  }
}

function getReviewEmailHTML(name: string, service: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%); padding: 40px 30px; text-align: center; color: white; }
        .header h1 { margin: 0; font-size: 28px; }
        .content { padding: 40px 30px; text-align: center; }
        .greeting { font-size: 18px; color: #333; margin-bottom: 20px; }
        .message { color: #555; line-height: 1.6; margin: 20px 0; font-size: 16px; }
        .cta { display: inline-block; background: #FF6B35; color: white; padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 25px 0; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #999; }
        .stars { font-size: 32px; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✨ Mulțumim pentru vizită!</h1>
        </div>
        <div class="content">
          <p class="greeting">Bună ${name}!</p>
          <p class="message">
            Sperăm că ai avut o experiență plăcută la Dental cu serviciul de <strong>${service}</strong>.<br><br>
            Ne-ar ajuta enorm dacă ai lăsa un review pe Google. Îți ia doar 1 minut!
          </p>
          <div class="stars">⭐⭐⭐⭐⭐</div>
          <a href="${GOOGLE_REVIEW_URL}" class="cta">Lasă un review pe Google</a>
          <p class="message">
            Mulțumim pentru încredere!<br>
            <strong>Echipa Dentaal</strong>
          </p>
        </div>
        <div class="footer">
         Dentaal | Strada Lalelelor nr.15
        </div>
      </div>
    </body>
    </html>
  `;
}

async function sendReviewSMS(review: PendingReview) {
  // FIX: era `name` (variabilă nedefinită) — trebuie `review.name`
  const message = `Buna ${review.name}! Ne-ar bucura mult un review sincer despre vizita ta la Dentaal: ${REVIEW_LINK} Multumim!`;

  const formattedPhone = review.phone.startsWith('+')
    ? review.phone
    : `+40${review.phone.replace(/\D/g, '')}`;

  const sms = await twilioClient.messages.create({
    body: message,
    from: process.env.TWILIO_NUMBER!,
    to: formattedPhone,
  });

  return sms;
}

async function sendReviewEmail(review: PendingReview) {
  if (!SENDGRID_FROM_EMAIL) {
    throw new Error(
      'Lipsește SENDGRID_FROM_EMAIL / EMAIL_FROM_ADDRESS în variabilele de mediu.'
    );
  }

  await sgMail.send({
    to: review.email,
    from: { email: SENDGRID_FROM_EMAIL, name: ' Dental' },
    subject: '🦷 Mulțumim pentru vizită! Ne lași un review?',
    html: getReviewEmailHTML(review.name, review.service),
  });
}

export async function POST(request: NextRequest) {
  console.log('🚀 API /send-reviews apelat la:', new Date().toISOString());

  try {
    assertDbEnv();
  } catch (err: any) {
    console.error('Config error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }

  try {
    // 1. Verifică autentificarea (permise request-uri de la Vercel Cron)
    const authHeader = request.headers.get('authorization');
    const userAgent = request.headers.get('user-agent');
    const isVercelCron = userAgent?.toLowerCase().includes('vercel');
    const cronSecret = process.env.CRON_SECRET;

    console.log('📋 Request info:', {
      userAgent,
      hasAuth: !!authHeader,
      isVercelCron,
    });

    if (!isVercelCron) {
      if (!cronSecret) {
        console.error('❌ CRON_SECRET lipsă în variabilele de mediu');
        return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
      }
      if (authHeader !== `Bearer ${cronSecret}`) {
        console.log('❌ Unauthorized request');
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }

    // 2. Găsește toate review-urile care trebuie trimise
    const now = new Date().toISOString();
    console.log('🔍 Căutare review-uri până la:', now);

    const pendingReviews = (await sql`
      SELECT *
      FROM pending_reviews
      WHERE sent = false
        AND review_scheduled_for <= ${now}
    `) as PendingReview[];

    console.log(`📊 Review-uri găsite: ${pendingReviews?.length || 0}`);

    if (!pendingReviews || pendingReviews.length === 0) {
      console.log('ℹ️ Niciun review de trimis');
      return NextResponse.json({
        success: true,
        message: 'No pending reviews to send',
        count: 0,
        timestamp: now,
      });
    }

    let smsSuccess = 0;
    let smsFailed = 0;
    let emailSuccess = 0;
    let emailFailed = 0;

    // 3. Trimite review-uri pentru fiecare programare
    for (const review of pendingReviews) {
      console.log(`\n🔄 Procesare review pentru: ${review.name} (${review.email})`);

      let smsOk = false;
      let emailOk = false;

      // Trimite SMS
      try {
        await sendReviewSMS(review);
        smsSuccess++;
        smsOk = true;
        console.log(`✅ SMS trimis către: ${review.phone}`);
      } catch (smsError: any) {
        smsFailed++;
        console.error(`❌ SMS eșuat pentru ${review.phone}:`, smsError.message);
      }

      // Trimite Email
      try {
        await sendReviewEmail(review);
        emailSuccess++;
        emailOk = true;
        console.log(`✅ Email trimis către: ${review.email}`);
      } catch (emailError: any) {
        emailFailed++;
        console.error(`❌ Email eșuat pentru ${review.email}:`, emailError.message);
      }

      // 4. Update status în baza de date
      if (smsOk || emailOk) {
        try {
          await sql`
            UPDATE pending_reviews
            SET sent = true,
                sms_sent = ${smsOk},
                email_sent = ${emailOk},
                sent_at = ${new Date().toISOString()}
            WHERE id = ${review.id}
          `;
          console.log(`✅ Status actualizat pentru ID ${review.id}`);
        } catch (updateErr: any) {
          console.error(`❌ Eroare update pentru ID ${review.id}:`, updateErr.message);
        }
      } else {
        const failedAttempts = (review.failed_attempts || 0) + 1;
        await sql`
          UPDATE pending_reviews
          SET failed_attempts = ${failedAttempts},
              last_error = 'Both SMS and Email failed'
          WHERE id = ${review.id}
        `;

        console.log(`⚠️ Ambele canale eșuate pentru ID ${review.id}, încercări: ${failedAttempts}`);
      }
    }

    // 5. Returnează rezultatul
    const finalStats = {
      success: true,
      message: `Reviews processed successfully`,
      timestamp: new Date().toISOString(),
      stats: {
        total: pendingReviews.length,
        sms: { success: smsSuccess, failed: smsFailed },
        email: { success: emailSuccess, failed: emailFailed },
      },
    };

    console.log('\n📊 REZULTAT FINAL:', finalStats);

    return NextResponse.json(finalStats);
  } catch (error: any) {
    console.error('❌ EROARE GENERALĂ:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

// GET pentru testare manuală și debugging
export async function GET() {
  try {
    assertDbEnv();
  } catch (err: any) {
    console.error('Config error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }

  const now = new Date().toISOString();

  console.log('🔍 GET request - verificare review-uri pending');

  try {
    const pending = await sql`
      SELECT *
      FROM pending_reviews
      WHERE sent = false
        AND review_scheduled_for <= ${now}
    `;

    const response = {
      pending: pending || [],
      count: pending?.length || 0,
      current_time: now,
      message: 'Use POST with proper authentication to send reviews',
      note: 'Vercel Cron poate apela POST fără autentificare',
    };

    console.log('📊 GET response:', response);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('❌ Eroare GET:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}