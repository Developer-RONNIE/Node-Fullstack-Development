export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp) {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Verify Your Email</h2>
      <p>Use the following One-Time Password (OTP) to complete your registration:</p>
      <h1 style="letter-spacing: 4px; color: #2563eb;">${otp}</h1>
      <p>Do not share this code with anyone.</p>
    </div>
  `;
}
