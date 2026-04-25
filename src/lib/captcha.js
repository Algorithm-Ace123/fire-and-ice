export async function verifyCaptcha(token) {
  const secretKey = process.env.ELECTIONS_TURNSTILE_SECRET_KEY;
  if (!token) return false;

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${secretKey}&response=${token}`,
    });
    
    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error("Captcha verification error:", error);
    return false;
  }
}
