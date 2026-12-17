import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { NOTICE_VERSION } from "../components/ConsentNotice"

/* Keep these in step with ConsentNotice.jsx. If you change any wording
   here or there, bump NOTICE_VERSION in ConsentNotice.jsx. */
const PRIVACY_EMAIL = "info@punjabbulls.com";
const GRIEVANCE_OFFICER = "Grievance Officer, PunjabBulls Technology Pvt. Ltd.";
const RETENTION =
  "12 months after your last interaction with us, or until you withdraw consent, whichever is earlier";

export default function Consent() {
  return (
    <main className="bg-[var(--color-background-light)] text-[var(--color-secondary)] min-h-screen">
      <SEO
        title="Data Consent & Collection Notice | PunjabBulls Technology"
        description="How PunjabBulls Technology Pvt. Ltd. collects, uses, stores and protects your personal data, and your rights under India's DPDP Act."
        canonical="/consent"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <section className="animate-fade-up">
          <span className="text-xs tracking-widest text-[var(--color-primary)]">
            DATA PROTECTION
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-primary)]">
            Data Consent &amp; Collection Notice
          </h1>
          <p className="mt-3 text-sm text-gray-600">
            Notice version: <span className="font-medium">{NOTICE_VERSION}</span>
          </p>
          <p className="mt-6 leading-relaxed max-w-2xl text-gray-700">
            This notice explains what personal data PunjabBulls Technology Pvt.
            Ltd. collects when you contact us, why we collect it, how long we keep
            it, and the rights you have under India's Digital Personal Data
            Protection (DPDP) Act.
          </p>
        </section>

        {/* Content */}
        <section className="mt-12 space-y-10">
          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">1. What we collect</h2>
            <p className="leading-relaxed text-gray-700">
              Your name, business name, phone number, email address, industry and
              the message you send us through our enquiry forms.
            </p>
          </div>

          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">2. Why we collect it</h2>
            <p className="leading-relaxed text-gray-700">
              Only to contact you about your enquiry and to share information
              about our Microsoft Dynamics 365 and ERP services. If you opt in
              separately, we may also send you updates and offers &mdash; this is
              optional and never required to submit a form.
            </p>
          </div>

          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">
              3. How long we keep it
            </h2>
            <p className="leading-relaxed text-gray-700">
              {RETENTION}. After that we delete it unless the law requires us to
              keep it longer.
            </p>
          </div>

          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">4. Who handles it</h2>
            <p className="leading-relaxed text-gray-700">
              PunjabBulls Technology Pvt. Ltd. and the service providers that
              process data on our behalf (such as our email and hosting
              providers). We do not sell your data.
            </p>
          </div>

          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">5. Your rights</h2>
            <p className="leading-relaxed text-gray-700">
              You can access, correct or erase your data, withdraw consent at any
              time (as easily as you gave it), nominate someone to act for you,
              and raise a grievance. To exercise any of these, write to{" "}
              <a
                className="underline text-[var(--color-primary)]"
                href={`mailto:${PRIVACY_EMAIL}`}
              >
                {PRIVACY_EMAIL}
              </a>{" "}
              ({GRIEVANCE_OFFICER}). If we do not resolve your complaint, you can
              approach the Data Protection Board of India.
            </p>
          </div>

          <div className="animate-fade-up">
            <h2 className="text-xl font-semibold mb-2">
              6. Withdrawing consent
            </h2>
            <p className="leading-relaxed text-gray-700">
              Email us at{" "}
              <a
                className="underline text-[var(--color-primary)]"
                href={`mailto:${PRIVACY_EMAIL}`}
              >
                {PRIVACY_EMAIL}
              </a>{" "}
              and we will stop processing your data and delete it, except where
              the law requires us to retain it.
            </p>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-14 border-t border-gray-200 pt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/privacy-policy"
            className="inline-block rounded-full bg-[var(--color-primary)] text-white px-6 py-3 text-sm"
          >
            Read the full Privacy Policy
          </Link>
          <Link
            to="/contact"
            className="inline-block rounded-full border border-[var(--color-primary)] text-[var(--color-primary)] px-6 py-3 text-sm"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
