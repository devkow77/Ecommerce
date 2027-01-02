const contactToEmail =
  process.env.CONTACT_TO_EMAIL?.trim() || "devkow77@gmail.com";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  resendApiKey: process.env.RESEND_API_KEY?.trim() ?? "",
  contactToEmail,
  contactFromEmail:
    process.env.CONTACT_FROM_EMAIL?.trim() || "Velora <onboarding@resend.dev>",
  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;
