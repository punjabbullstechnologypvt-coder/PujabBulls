import { Link } from "react-router-dom";

/* =====================================================
   EDIT THESE – they appear in the notice shown to users.
   Bump NOTICE_VERSION whenever you change any wording,
   so each saved consent is tied to the exact text agreed.
===================================================== */
export const NOTICE_VERSION = "v1.0 (2026-12-04)";
const PRIVACY_EMAIL = "info@punjabbulls.com";
const GRIEVANCE_OFFICER = "Grievance Officer, PunjabBulls Technology Pvt. Ltd."; // add a name
const RETENTION =
  "12 months after your last interaction with us, or until you withdraw consent, whichever is earlier";

export const CONSENT_TEXT =
  "I agree that PunjabBulls Technology Pvt. Ltd. may use my name, business name, phone number and email address to contact me about my enquiry, as described in the notice above.";
export const MARKETING_TEXT =
  "I also agree to receive updates and offers about PunjabBulls services. This is optional and not needed to submit this form.";

export default function ConsentNotice({ consent, setConsent, marketing, setMarketing, error }) {
  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-[#f4f6f3] p-4 text-xs leading-relaxed text-[#0f2418]/80 space-y-1.5">
        <p className="font-semibold text-[#0f2418] text-sm">What we collect and why</p>
        <p><strong>Data:</strong> your name, business name, phone number, email address, industry and message.</p>
        <p><strong>Why:</strong> only to contact you about your enquiry and share information about our Microsoft Dynamics 365 and ERP services.</p>
        <p><strong>How long we keep it:</strong> {RETENTION}. After that we delete it unless the law requires us to keep it.</p>
        <p><strong>Who handles it:</strong> PunjabBulls Technology Pvt. Ltd. and service providers that process data for us (such as email and hosting providers). We do not sell your data.</p>
        <p>
          <strong>Your rights:</strong> access, correct or erase your data, withdraw consent at any time (as easily as you gave it), nominate someone to act for you, and raise a grievance. Write to{" "}
          <a className="underline text-[#0f5132]" href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> ({GRIEVANCE_OFFICER}).
          If we do not resolve your complaint, you can approach the Data Protection Board of India.
        </p>
        <p>
          Full <Link to="/privacy-policy" target="_blank" className="underline text-[#0f5132]">Privacy Policy</Link>.
        </p>
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="lead-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "lead-consent-err" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#0f5132]"
          />
          <label htmlFor="lead-consent" className="text-sm text-[#0f2418]">{CONSENT_TEXT}</label>
        </div>
        {error && <p id="lead-consent-err" className="mt-1 text-sm text-red-600">{error}</p>}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="lead-consent-marketing"
          type="checkbox"
          checked={marketing}
          onChange={(e) => setMarketing(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#0f5132]"
        />
        <label htmlFor="lead-consent-marketing" className="text-sm text-[#0f2418]">
          <em>(Optional)</em> {MARKETING_TEXT}
        </label>
      </div>
    </div>
  );
}
