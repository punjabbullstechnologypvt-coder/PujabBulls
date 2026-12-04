import Consent from "../models/Consent.js";
import resend from "../config/resend.js";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = (phone) =>
  /^\+?\d{8,15}$/.test(phone.replace(/[\s\-().]/g, ""));

// User input goes into HTML emails, so escape it.
const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// POST /api/consent
export const createConsent = async (req, res) => {
  try {
    const name = str(req.body.name, 100);
    const companyName = str(req.body.companyName, 150);
    const phone = str(req.body.phone, 20);
    const email = str(req.body.email, 150);
    const noticeVersion = str(req.body.noticeVersion, 50);
    const consentText = str(req.body.consentText, 1000);
    const marketingConsent = req.body.marketingConsent === true;
    const marketingConsentText = marketingConsent
      ? str(req.body.marketingConsentText, 1000)
      : "";
    const pageUrl = str(req.body.pageUrl, 300);

    if (!name || !companyName || !phone || !email) {
      return res.status(400).json({
        success: false,
        message: "Name, company name, phone number and email are required",
      });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email address" });
    }
    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, message: "Invalid contact number" });
    }
    // Consent must be an explicit "true" – never assumed.
    if (req.body.consentGiven !== true || !noticeVersion || !consentText) {
      return res.status(400).json({
        success: false,
        message: "Consent is required to submit this form",
      });
    }

    // 1. Save the consent record first (source of truth).
    const record = await Consent.create({
      name,
      companyName,
      phone,
      email,
      consentGiven: true,
      marketingConsent,
      noticeVersion,
      consentText,
      marketingConsentText,
      pageUrl,
    });

    const when = record.createdAt.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 2. Email to you (MY_EMAIL, CC_EMAIL optional) – best effort.
    resend.emails
      .send({
        from: process.env.RESEND_FROM_EMAIL,
        to: [process.env.MY_EMAIL],
        cc: process.env.CC_EMAIL ? [process.env.CC_EMAIL] : undefined,
        replyTo: email,
        subject: `New consent form: ${name} (${companyName})`,
        html: `
          <h2>New consent form submission</h2>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Company:</strong> ${esc(companyName)}</p>
          <p><strong>Phone:</strong> ${esc(phone)}</p>
          <p><strong>Email:</strong> ${esc(email)}</p>
          <hr />
          <p><strong>Consent to be contacted:</strong> Yes</p>
          <p><strong>Marketing updates (optional):</strong> ${marketingConsent ? "Yes" : "No"}</p>
          <p style="color:#666;font-size:12px;">
            Consent given: ${esc(when)} IST · Notice version: ${esc(noticeVersion)}<br/>
            Page: ${esc(pageUrl) || "-"} · Record ID: ${record._id}
          </p>
        `,
      })
      .then(({ error }) => {
        if (error) return console.error("Consent admin email error:", error);
        Consent.findByIdAndUpdate(record._id, { adminEmailSent: true }).catch(() => {});
      })
      .catch((err) => console.error("Consent admin email error:", err));

    // 3. Confirmation to the person, with how to withdraw – best effort.
    resend.emails
      .send({
        from: process.env.RESEND_FROM_EMAIL,
        to: [email],
        subject: "Your consent has been recorded — PunjabBulls Technology",
        html: `
          <h2>Thank you, ${esc(name)}</h2>
          <p>This confirms that on ${esc(when)} IST you agreed that PunjabBulls Technology Pvt. Ltd.
          may use your name, company name, phone number and email address to contact you about your enquiry.
          ${marketingConsent ? "You also agreed to receive updates about our services." : ""}</p>
          <p>You can withdraw your consent, or ask to access, correct or erase your data, at any time by
          replying to this email or writing to ${esc(process.env.PRIVACY_EMAIL || process.env.MY_EMAIL)}.</p>
          <p>Regards,<br/>PunjabBulls Technology Pvt. Ltd.</p>
        `,
      })
      .then(({ error }) => {
        if (error) return console.error("Consent user email error:", error);
        Consent.findByIdAndUpdate(record._id, { userEmailSent: true }).catch(() => {});
      })
      .catch((err) => console.error("Consent user email error:", err));

    return res.status(201).json({ success: true, message: "Consent recorded" });
  } catch (err) {
    console.error("Create consent error:", err);
    return res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};
