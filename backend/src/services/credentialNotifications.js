import nodemailer from 'nodemailer';
import twilio from 'twilio';

function getEmailTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT || 587) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

function getSmsClient() {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_FROM_NUMBER) return null;
  return { client: twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN), from: TWILIO_FROM_NUMBER };
}

export async function sendLoginCredentials({ name, email, phone, role, password }) {
  const emailTransport = getEmailTransport();
  const smsConfig = getSmsClient();
  const status = {
    email: emailTransport ? 'pending' : 'not_configured',
    sms: smsConfig ? 'pending' : 'not_configured',
  };
  const loginUrl = process.env.APP_LOGIN_URL || process.env.CLIENT_ORIGIN || 'http://localhost:5173';
  const subject = 'Your school portal login details';
  const message = `Hello ${name}, your ${role} portal account is ready. Login email: ${email}. Temporary password: ${password}. Login: ${loginUrl}. Please change this password after your first login.`;

  if (emailTransport) {
    try {
      await emailTransport.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject,
        text: message,
      });
      status.email = 'sent';
    } catch (error) {
      status.email = 'failed';
      status.emailError = error.message;
    }
  }

  if (smsConfig && phone) {
    try {
      await smsConfig.client.messages.create({
        body: message,
        from: smsConfig.from,
        to: phone,
      });
      status.sms = 'sent';
    } catch (error) {
      status.sms = 'failed';
      status.smsError = error.message;
    }
  } else if (smsConfig && !phone) {
    status.sms = 'missing_phone';
  }

  return status;
}

export function hasNotificationProvider() {
  return Boolean(getEmailTransport() || getSmsClient());
}
