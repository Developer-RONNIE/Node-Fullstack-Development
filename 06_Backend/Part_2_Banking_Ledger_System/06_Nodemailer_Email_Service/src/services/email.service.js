const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

async function sendEmail(to, subject, text, html) {
  const info = await transporter.sendMail({
    from: `"Backend Ledger" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });
  return info;
}

async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to Backend Ledger!";
  const text = `Hello ${name}, thank you for registering at Backend Ledger.`;
  const html = `<p>Hello <strong>${name}</strong>,</p><p>Thank you for registering at Backend Ledger.</p>`;
  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Successful";
  const text = `Hello ${name}, your transfer of ${amount} to account ${toAccount} succeeded.`;
  const html = `<p>Hello <strong>${name}</strong>,</p><p>Your transfer of <strong>${amount}</strong> to account <code>${toAccount}</code> succeeded.</p>`;
  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Failed";
  const text = `Hello ${name}, your transfer of ${amount} to account ${toAccount} could not be processed.`;
  const html = `<p>Hello <strong>${name}</strong>,</p><p>Your transfer of <strong>${amount}</strong> to account <code>${toAccount}</code> failed.</p>`;
  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendRegistrationEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail,
};
