import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Prose } from "@/components/ui";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Doot collects, uses and protects personal data shared through this website, in line with India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy-policy",
  keywords: [],
});

// TODO(legal): template text. Have it reviewed and fill in legal name, address and grievance officer.
export default function PrivacyPolicyPage() {
  const contact = site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <a href={site.phoneHref}>{site.phone}</a>
  );

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" lead={`Last updated: ${site.legalUpdated}`} />
      <Prose>
        <p>
          This policy explains how {site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;, &quot;us&quot;) collects,
          uses and protects personal data when you visit {site.url.replace(/^https?:\/\//, "")} or contact us. We
          process personal data in line with India&apos;s Digital Personal Data Protection Act, 2023 and other
          applicable laws.
        </p>

        <h2>1. Data we collect</h2>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, mobile number, email address and anything you write in your
            message.
          </li>
          <li>
            <strong>Communication:</strong> records of calls, emails or messages you exchange with us.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider may log your IP address, browser type and pages
            requested, for security and to keep the site running.
          </li>
        </ul>
        <p>
          This website does not use advertising or analytics cookies. It stores your colour theme choice (light or
          dark) in your browser&apos;s local storage; this never leaves your device.
        </p>

        <h2>2. How we use it</h2>
        <ul>
          <li>To reply to your enquiry and discuss, quote for and deliver our services.</li>
          <li>To manage our relationship with you if you become a client.</li>
          <li>To keep the website secure and prevent abuse.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>
        <p>We do not sell your personal data and we do not use it for unrelated marketing without your consent.</p>

        <h2>3. Consent</h2>
        <p>
          By submitting the contact form you consent to us using the details you provide to respond to your enquiry.
          You can withdraw consent at any time by contacting us; this does not affect processing already carried out.
        </p>

        <h2>4. Sharing</h2>
        <p>
          We share data only with service providers who help us run our business, such as hosting, email and
          communication tools, under obligations to protect it, or where required by law.
        </p>

        <h2>5. Retention</h2>
        <p>
          Enquiries that do not lead to a project are deleted within 24 months. Client records are kept for as long as
          needed to deliver services and meet legal obligations.
        </p>

        <h2>6. Security</h2>
        <p>
          We use reasonable technical and organisational measures to protect personal data. No method of transmission
          over the internet is completely secure, but we work to protect your information.
        </p>

        <h2>7. Your rights</h2>
        <p>
          Subject to applicable law, you may ask to access, correct, update or erase your personal data, withdraw
          consent, or nominate someone to exercise your rights. Contact us at {contact} and we will respond within a
          reasonable time.
        </p>

        <h2>8. Grievances</h2>
        <p>
          If you have a concern about how we handle your data, contact our grievance officer at {contact}. If you are
          not satisfied with our response, you may approach the Data Protection Board of India.
        </p>

        <h2>9. Changes</h2>
        <p>
          We may update this policy from time to time. The date at the top shows when it last changed. See also our{" "}
          <Link href="/terms-and-conditions">terms and conditions</Link>.
        </p>
      </Prose>
    </>
  );
}
