import mongoose from "mongoose";

// One document per consent given. This is the "proof of consent" record
// DPDP expects you to be able to produce, so we store exactly what the
// person saw and agreed to, plus when.
const consentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },

    // Consent for the main purpose (contacting about the enquiry)
    consentGiven: { type: Boolean, required: true },
    // Separate, optional consent for marketing updates
    marketingConsent: { type: Boolean, default: false },

    noticeVersion: { type: String, required: true },
    consentText: { type: String, required: true },
    marketingConsentText: { type: String, default: "" },
    pageUrl: { type: String, default: "" },

    // Set when the person withdraws consent (handle via admin / email request)
    withdrawnAt: { type: Date, default: null },

    adminEmailSent: { type: Boolean, default: false },
    userEmailSent: { type: Boolean, default: false },
  },
  { timestamps: true }, // createdAt = moment consent was given
);

export default mongoose.model("Consent", consentSchema);
