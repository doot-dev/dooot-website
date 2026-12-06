import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Prose } from "@/components/ui";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms and Conditions",
  description:
    "Terms for using the Doot website and our software, website and mobile app development services, including content, liability and governing law.",
  path: "/terms-and-conditions",
  keywords: [],
});

// TODO(legal): template text. Have it reviewed; set the city for jurisdiction (section 9).
export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms and conditions" lead={`Last updated: ${site.legalUpdated}`} />
      <Prose>
        <p>
          These terms govern your use of this website, operated by {site.legalName} (&quot;{site.name}&quot;,
          &quot;we&quot;, &quot;us&quot;). By using the website you agree to them. If you do not agree, please do not
          use the website.
        </p>

        <h2>1. Our services</h2>
        <p>
          We provide software, website and mobile application design and development, and related services. Any
          project we take on is governed by a separate written proposal, statement of work or agreement. If that
          agreement conflicts with these terms, the agreement prevails.
        </p>

        <h2>2. Use of the website</h2>
        <ul>
          <li>Use the website only for lawful purposes.</li>
          <li>Do not attempt to disrupt, overload or gain unauthorised access to the website or its systems.</li>
          <li>Do not submit false information or other people&apos;s details through our forms.</li>
        </ul>

        <h2>3. Website content</h2>
        <p>
          Content on this website, including text, graphics and the {site.name} name and logo, belongs to us or our
          licensors. You may view and share it for personal, non-commercial purposes; any other use needs our written
          permission.
        </p>

        <h2>4. Information only</h2>
        <p>
          Information on the website is for general purposes and may change without notice. Estimates or timelines
          mentioned here are indicative; a binding quote is only given in a written proposal.
        </p>

        <h2>5. Intellectual property in client work</h2>
        <p>
          Unless a project agreement says otherwise, ownership of deliverables created specifically for a client
          transfers to that client on full payment. We may reuse general know-how, tools and open-source components.
        </p>

        <h2>6. Third-party links</h2>
        <p>We are not responsible for the content or practices of websites we link to.</p>

        <h2>7. Liability</h2>
        <p>
          The website is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for indirect or
          consequential loss arising from your use of the website.
        </p>

        <h2>8. Privacy</h2>
        <p>
          Our <Link href="/privacy-policy">privacy policy</Link> explains how we handle personal data you share with us.
        </p>

        <h2>9. Governing law</h2>
        <p>These terms are governed by the laws of India, and disputes are subject to the jurisdiction of Indian courts.</p>

        <h2>10. Changes and contact</h2>
        <p>
          We may update these terms; the date at the top shows the latest version. Questions? Call us on{" "}
          <a href={site.phoneHref}>{site.phone}</a>
          {site.email && (
            <>
              {" "}
              or email <a href={`mailto:${site.email}`}>{site.email}</a>
            </>
          )}
          .
        </p>
      </Prose>
    </>
  );
}
