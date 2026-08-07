// app/api/send-review-emails/route.ts
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { sql } from '@/lib/db';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_FROM_ADDRESS || 'avdev.space@gmail.com',
    pass: process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS || 'niuo pxhu uwdy otia',
  },
  pool: true,
  maxConnections: 3,
});

const CRON_SECRET = process.env.CRON_SECRET || 'x7kP9mQzL2vR8tWnY4jF6hB3eG1cD5a';
const REVIEW_FORM_BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://clinq-next.vercel.app';

const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=ChIJ7e2UjRXcN0cR_nJCHrIOFXw`;

type PendingReview = {
  id: string;
  email: string;
  name: string;
  service: string;
  phone: string | null;
};

// Verificare runtime a env vars Neon — nu blocăm build-ul, dar
// oprim execuția clar dacă cineva apelează endpoint-ul fără config corect.
function assertDbEnv() {
  if (!process.env.DATABASE_URL) {
    throw new Error('Lipsește DATABASE_URL în variabilele de mediu.');
  }
}

/* ─────────────────────────────────────────────────────────────────────
   EMAIL REVIEW — Dentaal dental clinic brand
────────────────────────────────────────────────────────────────────*/
function getReviewEmailHTML(name: string, service: string, email: string): string {
  return /* html */ `
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mulțumim pentru vizită · Dentaal</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background:#dad3d3;font-family:'DM Sans',system-ui,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#dad3d3;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">

          <!-- ══ HERO HEADER ══ -->
          <tr>
            <td style="background:linear-gradient(160deg,#2d1810 0%,#462513 100%);border-radius:16px 16px 0 0;padding:64px 48px 52px;text-align:center;border-bottom:1px solid #3d2a20;position:relative;">

              <!-- Brand mark -->
              <p style="margin:0 0 24px;font-size:10px;letter-spacing:5px;text-transform:uppercase;color:rgba(250,247,243,0.35);">Baia Mare, România</p>

              <!-- Ornament -->
              <div style="margin-bottom:28px;">
                <span style="display:inline-block;width:48px;height:1px;background:linear-gradient(90deg,transparent,#d4663e);vertical-align:middle;"></span>
                <span style="display:inline-block;width:5px;height:5px;background:#d4663e;border-radius:50%;margin:0 12px;vertical-align:middle;"></span>
                <span style="display:inline-block;width:48px;height:1px;background:linear-gradient(90deg,#d4663e,transparent);vertical-align:middle;"></span>
              </div>

              <!-- Logo text -->
              <h1 style="margin:0 0 6px;font-family:'Playfair Display',serif;font-size:52px;font-weight:400;font-style:italic;color:#faf7f3;letter-spacing:2px;line-height:1;">Dentaal</h1>
              <p style="margin:0 0 36px;font-size:10px;letter-spacing:5px;text-transform:uppercase;color:#d4663c;">Clinică Stomatologică Premium</p>

              <!-- Main headline -->
              <h2 style="margin:0;font-family:'Playfair Display',serif;font-size:34px;font-weight:400;color:#faf7f3;line-height:1.3;">
                Mulțumim pentru<br>
                <em style="color:#d87236;">vizita ta</em>
              </h2>

            </td>
          </tr>

          <!-- ══ BODY ══ -->
          <tr>
            <td style="background:#faf7f3;padding:52px 48px 44px;">

              <!-- Personalized message -->
              <p style="margin:0 0 10px;font-family:'Playfair Display',serif;font-size:24px;font-style:italic;color:#2d1810;text-align:center;">
                Bună, ${name}.
              </p>
              <p style="margin:0 0 36px;font-size:15px;color:#6b5040;line-height:1.8;text-align:center;">
                Sperăm că serviciul de <strong style="color:#462513;">${service}</strong><br>
                ți-a depășit așteptările și ai plecat cu un zâmbet sănătos.
              </p>

              <!-- Divider -->
              <div style="text-align:center;margin-bottom:36px;">
                <span style="display:inline-block;width:60px;height:1px;background:linear-gradient(90deg,transparent,#e8ddd5,transparent);vertical-align:middle;"></span>
                <span style="display:inline-block;width:4px;height:4px;background:#d4663c;border-radius:50%;margin:0 10px;vertical-align:middle;opacity:0.5;"></span>
                <span style="display:inline-block;width:60px;height:1px;background:linear-gradient(90deg,transparent,#e8ddd5,transparent);vertical-align:middle;"></span>
              </div>

              <!-- Review ask -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff;border-radius:14px;border:1px solid #e8ddd5;overflow:hidden;margin-bottom:32px;">
                <tr>
                  <td style="padding:36px 40px;text-align:center;">
                    <!-- Stars -->
                    <p style="margin:0 0 16px;font-size:28px;letter-spacing:6px;">⭐⭐⭐⭐⭐</p>
                    <h3 style="margin:0 0 12px;font-family:'Playfair Display',serif;font-size:26px;font-weight:400;color:#2d1810;">Experiența ta contează</h3>
                    <p style="margin:0 0 28px;font-size:14px;color:#9a7a6a;line-height:1.7;max-width:360px;margin-left:auto;margin-right:auto;">
                      30 de secunde din timpul tău ne ajută să aducem mai mulți oameni spre experiența pe care tocmai ai trăit-o.
                    </p>

                    <!-- CTA Button -->
                    <a href="${GOOGLE_REVIEW_URL}"
                       style="display:inline-block;background:linear-gradient(135deg,#d4663c 0%,#d87236 100%);color:#fff;text-decoration:none;padding:16px 44px;border-radius:8px;font-weight:600;font-size:14px;letter-spacing:1.5px;text-transform:uppercase;font-family:'DM Sans',sans-serif;">
                      Lasă o recenzie →
                    </a>

                    <p style="margin:20px 0 0;font-size:12px;color:#b09080;">1 minut · Experiența ta contează</p>
                  </td>
                </tr>
              </table>

              <!-- Quote / brand statement -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff8f4;border-radius:10px;border-left:3px solid #d4663c;">
                <tr>
                  <td style="padding:24px 28px;">
                    <p style="margin:0;font-family:'Playfair Display',serif;font-size:19px;font-style:italic;color:#6b5040;line-height:1.6;">
                      „Fiecare pacient merită nu doar un zâmbet sănătos, ci o operă de artă care să le reflecte personalitatea."
                    </p>
                    <p style="margin:10px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#d4663c;">— Dr. Andrei Vasilescu</p>
                  </td>
                </tr>
              </table>

              <!-- Sign off -->
              <p style="margin:40px 0 0;font-size:14px;color:#9a7a6a;text-align:center;line-height:1.7;">
                Cu respect,<br>
                <span style="font-family:'Playfair Display',serif;font-size:20px;color:#2d1810;font-style:italic;">Dr. Andrei Vasilescu & Echipa Dentaal</span>
              </p>

            </td>
          </tr>

          <!-- ══ FOOTER ══ -->
          <tr>
            <td style="background:#f5efe8;border-radius:0 0 16px 16px;padding:28px 48px;text-align:center;border-top:1px solid #e8ddd5;">
              <div style="margin-bottom:14px;">
                <span style="display:inline-block;width:24px;height:1px;background:#e8ddd5;vertical-align:middle;"></span>
                <span style="display:inline-block;width:4px;height:4px;background:#d4663c;border-radius:50%;margin:0 8px;vertical-align:middle;opacity:0.4;"></span>
                <span style="display:inline-block;width:24px;height:1px;background:#e8ddd5;vertical-align:middle;"></span>
              </div>
              <p style="margin:0 0 4px;font-size:12px;color:#b09080;letter-spacing:0.5px;">Clinica Dentaal · Strada Petru Rareș 20, 430181 Baia Mare</p>
              <p style="margin:0 0 4px;font-size:12px;color:#b09080;">
                <a href="tel:0745068273" style="color:#9a7a6a;text-decoration:none;">0745 068 273</a>
                &nbsp;·&nbsp;
                <a href="https://clinq-next.vercel.app" style="color:#9a7a6a;text-decoration:none;">clinq-next.vercel.app</a>
              </p>
              <p style="margin:10px 0 0;font-size:11px;color:#c8b8ac;">© ${new Date().getFullYear()} Dentaal · Luni–Sâmbătă 9:00–19:00</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`;
}

/* ─────────────────────────────────────────────────────────────────────
   API HANDLERS
────────────────────────────────────────────────────────────────────*/
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json(
      { error: 'Unauthorized – invalid or missing token' },
      { status: 401 }
    );
  }

  try {
    assertDbEnv();
  } catch (err: any) {
    console.error('Config error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }

  const now = new Date().toISOString();
  // YYYY-MM-DD — filtru strict: doar rândurile create AZI
  const todayCreated = now.split('T')[0];

  try {
    const pending = (await sql`
      SELECT id, email, name, service, phone
      FROM pending_reviews
      WHERE sent = false
        AND created_at::date = ${todayCreated}::date
      LIMIT 20
    `) as PendingReview[];

    if (!pending || pending.length === 0) {
      return NextResponse.json(
        { success: true, message: 'Nicio recenzie în așteptare', count: 0, current_time: now },
        { status: 200 }
      );
    }

    let successCount = 0;
    let failedCount = 0;
    const results: any[] = [];

    for (const item of pending) {
      try {
        await transporter.sendMail({
          from: `"Clinica Dentaal" <${process.env.EMAIL_FROM_ADDRESS || 'avdev.space@gmail.com'}>`,
          to: item.email,
          subject: `${item.name}, îți mulțumim pentru vizita ta 🦷`,
          html: getReviewEmailHTML(item.name, item.service, item.email),
        });

        await sql`
          UPDATE pending_reviews
          SET sent = true, sent_at = ${now}
          WHERE id = ${item.id}
        `;

        successCount++;
        results.push({ email: item.email, status: 'success' });
      } catch (err: any) {
        failedCount++;
        const errorMessage = err.message || 'Eroare necunoscută';

        await sql`
          UPDATE pending_reviews
          SET failed_attempts = COALESCE(failed_attempts, 0) + 1,
              last_error = ${errorMessage}
          WHERE id = ${item.id}
        `;

        results.push({ email: item.email, status: 'failed', error: errorMessage });
        console.error(`Eroare trimitere review → ${item.email}:`, errorMessage);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `${successCount} review-uri trimise, ${failedCount} eșuate`,
        successCount,
        failedCount,
        results,
        current_time: now,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error('Critical error in send-review-emails:', err);
    return NextResponse.json(
      { error: 'Internal server error', details: err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    assertDbEnv();
  } catch (err: any) {
    console.error('Config error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }

  const todayDate = new Date().toISOString().slice(0, 10);

  try {
    const data = await sql`
      SELECT id, email, name, service, phone, sent, sent_at,
             failed_attempts, last_error, review_email_scheduled_for, appointment_date
      FROM pending_reviews
      WHERE sent = false
        AND appointment_date = ${todayDate}::date
      ORDER BY review_email_scheduled_for ASC
      LIMIT 10
    `;

    return NextResponse.json({ pending_count: data?.length || 0, items: data || [] });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}