import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Template OTP (votre design)
export const sendOtpEmail = async (to: string, otp: string) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f7fc; margin: 0; padding: 0; }
        .container { max-width: 550px; margin: 30px auto; background: #ffffff; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #d60b0b 0%, #5b0404 100%); padding: 30px 20px; text-align: center; }
        .header h1 { margin: 0; color: white; font-size: 24px; font-weight: 600; letter-spacing: 1px; }
        .content { padding: 35px 25px; text-align: center; }
        .otp-code { background: #f0f4ff; font-size: 42px; font-weight: bold; letter-spacing: 8px; padding: 20px; border-radius: 12px; color: #ab0909; margin: 20px 0; font-family: monospace; }
        .message { color: #333; font-size: 16px; line-height: 1.5; margin-bottom: 10px; }
        .expiry { color: #999; font-size: 13px; margin-top: 20px; }
        .footer { background: #f8f9fc; padding: 15px; text-align: center; border-top: 1px solid #e9ecef; }
        .footer p { margin: 0; color: #6c757d; font-size: 12px; }
        .btn { display: inline-block; background: #ab0909; color: white; padding: 10px 25px; border-radius: 30px; text-decoration: none; margin-top: 20px; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1> ITTIQ CRM </h1>
        </div>
        <div class="content">
          <p class="message">Merci de vous inscrire sur <strong>ITTIQ CRM</strong> !</p>
          <p class="message">Voici votre code de vérification :</p>
          <div class="otp-code">${otp}</div>
          <p class="message">Ce code expire dans <strong>15 minutes</strong>.</p>
        </div>
        <div class="footer">
          <p>&copy; 2026 ITTIQ CRM - Tous droits réservés</p>
          <p>Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"ITTIQ CRM" <${process.env.SMTP_FROM || 'noreply@ittiq.com'}>`,
    to,
    subject: '🔐 Votre code de vérification ITTIQ CRM',
    html,
  });
};

// Email d’invitation (même design, contenu différent)
export const sendInvitationEmail = async (to: string, token: string) => {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const acceptLink = `${frontendUrl}/accept-invite?token=${token}`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f7fc; margin: 0; padding: 0; }
        .container { max-width: 550px; margin: 30px auto; background: #ffffff; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #d60b0b 0%, #5b0404 100%); padding: 30px 20px; text-align: center; }
        .header h1 { margin: 0; color: white; font-size: 24px; font-weight: 600; letter-spacing: 1px; }
        .content { padding: 35px 25px; text-align: center; }
        .invite-link { background: #f0f4ff; font-size: 18px; padding: 15px; border-radius: 12px; color: #ab0909; margin: 20px 0; word-break: break-all; }
        .message { color: #333; font-size: 16px; line-height: 1.5; margin-bottom: 10px; }
        .footer { background: #f8f9fc; padding: 15px; text-align: center; border-top: 1px solid #e9ecef; }
        .footer p { margin: 0; color: #6c757d; font-size: 12px; }
        .btn { display: inline-block; background: #ab0909; color: white; padding: 10px 25px; border-radius: 30px; text-decoration: none; margin-top: 20px; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1> ITTIQ CRM </h1>
        </div>
        <div class="content">
          <p class="message">Vous avez été invité à rejoindre <strong>ITTIQ CRM</strong> !</p>
          <p class="message">Cliquez sur le bouton ci-dessous pour créer votre compte :</p>
          <a href="${acceptLink}" class="btn">Accepter l'invitation</a>
          <p class="message" style="margin-top: 20px;">Ce lien expire dans 7 jours.</p>
        </div>
        <div class="footer">
          <p>&copy; 2026 ITTIQ CRM - Tous droits réservés</p>
          <p>Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"ITTIQ CRM" <${process.env.SMTP_FROM || 'noreply@ittiq.com'}>`,
    to,
    subject: 'Invitation à rejoindre ITTIQ CRM',
    html,
  });
};