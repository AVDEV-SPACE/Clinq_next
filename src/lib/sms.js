// src/lib/sms.js \
import twilio from 'twilio';

export const sendSMS = async (toPhone, message) => {
  const accountSid  = process.env.TWILIO_SID;
  const authToken   = process.env.TWILIO_TOKEN;
  const fromNumber  = process.env.TWILIO_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    console.error('Twilio credentials missing');
    return { success: false, error: 'Twilio not configured' };
  }

  const client = twilio(accountSid, authToken);

  try {
    const sms = await client.messages.create({
      body: message,
      from: fromNumber,
      to: toPhone.startsWith('+') ? toPhone : `+40${toPhone.replace(/\D/g, '')}`,
    });
    console.log('SMS sent:', sms.sid);
    return { success: true };
  } catch (error) {
    console.error('SMS error:', error);
    return { success: false, error: error.message };
  }
};