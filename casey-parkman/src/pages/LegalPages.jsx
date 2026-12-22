function LegalLayout({ eyebrow, title, subtitle, effectiveDate, sections, go, otherLabel, otherPage }) {
  return (
    <main className="inner-page legal-page">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead inner-lead">{subtitle}</p>

      <div className="legal-meta">
        <span>
          <strong>Effective Date:</strong> {effectiveDate}
        </span>
        <span>
          <strong>Entity:</strong> PFIN Services (Performance &amp; Firm Integration)
        </span>
      </div>

      <p className="legal-notice">
        <strong>Notice:</strong> This document is provided as a general
        informational policy for the PFIN Services website. It should be
        reviewed and tailored by qualified legal counsel before final
        commercial publication.
      </p>

      <div className="legal-body">
        {sections.map((section, index) => (
          <section className="legal-section" key={section.heading}>
            <h2>
              <span className="legal-num">
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.heading}
            </h2>
            {section.content}
          </section>
        ))}
      </div>

      <aside className="panel panel-dark legal-contact-card">
        <p className="eyebrow">QUESTIONS &amp; REQUESTS</p>
        <h2>Contact PFIN Services</h2>
        <p>
          For questions about this policy, data requests, or engagement terms,
          reach us directly using the details below.
        </p>
        <div className="legal-contact-grid">
          <div className="contact-item">
            <span className="contact-label">Email</span>
            <a href="mailto:info@pfin-foundation.com">
              info@pfin-foundation.com
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Phone</span>
            <a href="tel:+13073162524">307-316-2524</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Address</span>
            <address>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2232+Dell+Range+Blvd+Ste+303-1008+Cheyenne%2C+WY+82009"
                target="_blank"
                rel="noopener noreferrer"
              >
                2232 Dell Range Blvd Ste 303-1008
                <br />
                Cheyenne, WY 82009
              </a>
            </address>
          </div>
        </div>
      </aside>

      <div className="actions legal-actions">
        <button className="outline" type="button" onClick={() => go('home')}>
          ← Return to Homepage
        </button>
        <button className="primary" type="button" onClick={() => go(otherPage)}>
          View {otherLabel} →
        </button>
      </div>
    </main>
  );
}

const privacySections = [
  {
    heading: 'Overview and Scope',
    content: (
      <p>
        PFIN Services (Performance &amp; Firm Integration) respects your
        privacy. This Privacy Policy explains how information may be collected,
        used, stored, and protected when you visit this website, inquire about
        our B2B management consulting services, or communicate with us at{' '}
        <a className="inline-link" href="mailto:info@pfin-foundation.com">
          info@pfin-foundation.com
        </a>
        .
      </p>
    ),
  },
  {
    heading: 'Information We Collect',
    content: (
      <>
        <p>
          Depending on how you interact with PFIN Services, we may collect the
          following categories of information:
        </p>
        <ul>
          <li>
            <strong>Inquiry &amp; Business Contact Information:</strong> Your
            business name, full name, business email address, phone number,
            service interest, and any operational goals you choose to share.
          </li>
          <li>
            <strong>Direct Communications:</strong> Records of emails, phone
            calls, and correspondence sent to us, including messages sent to{' '}
            <a className="inline-link" href="mailto:info@pfin-foundation.com">
              info@pfin-foundation.com
            </a>
            .
          </li>
          <li>
            <strong>Technical &amp; Hosting Data:</strong> Standard server or
            browser information such as IP address, browser type, referring
            pages, and timestamps that may be processed automatically by web
            hosting infrastructure to maintain security and performance.
          </li>
        </ul>
        <p>
          <em>Note on the demo inquiry form:</em> In the current version of this
          website, submitting the online Contact form operates locally in your
          browser for demonstration purposes and does not transmit data to a
          live backend database. For real inquiries, please email{' '}
          <a className="inline-link" href="mailto:info@pfin-foundation.com">
            info@pfin-foundation.com
          </a>{' '}
          or call{' '}
          <a className="inline-link" href="tel:+13073162524">
            307-316-2524
          </a>
          .
        </p>
      </>
    ),
  },
  {
    heading: 'How We Use Information',
    content: (
      <>
        <p>We may use the information described above to:</p>
        <ul>
          <li>Respond to business inquiries and consultation requests.</li>
          <li>
            Schedule and conduct Executive Advisory sessions, Team Briefings,
            and discovery conversations.
          </li>
          <li>
            Administer future subscriptions, billing, and account access for the
            Executive Playbook Vault once live systems are enabled.
          </li>
          <li>
            Operate, maintain, secure, and improve our website and service
            offerings.
          </li>
          <li>Comply with applicable legal, tax, and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'How Information Is Shared',
    content: (
      <>
        <p>
          PFIN Services does <strong>not</strong> sell your personal
          information. We may share information only in the following limited
          circumstances:
        </p>
        <ul>
          <li>
            <strong>Service Providers:</strong> With trusted vendors supporting
            hosting, email, scheduling, analytics, or payment processing (when
            live billing is activated), solely as needed to perform services on
            our behalf.
          </li>
          <li>
            <strong>Legal Compliance:</strong> When required by law, subpoena,
            court order, or to protect the rights, safety, and property of PFIN
            Services, our clients, or others.
          </li>
          <li>
            <strong>Business Transactions:</strong> In connection with a
            merger, reorganization, acquisition, or sale of business assets,
            subject to appropriate confidentiality protections.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Cookies and Analytics',
    content: (
      <p>
        This website does not intentionally place advertising cookies on its
        own. If analytics, scheduling widgets, or third-party checkout tools are
        integrated in the future, those tools may use cookies or similar browser
        storage technologies to function properly or measure site usage. You can
        manage or disable cookies at any time through your browser settings.
      </p>
    ),
  },
  {
    heading: 'Data Retention and Security',
    content: (
      <p>
        We retain business contact and correspondence records only for as long
        as reasonably necessary to respond to your request, fulfill active
        engagements, maintain business records, or satisfy legal requirements.
        We use reasonable administrative and technical safeguards to protect
        information in our care, though no method of internet transmission or
        electronic storage can be guaranteed to be 100% secure. Please avoid
        sending sensitive financial account numbers, passwords, or regulated
        personal data through unencrypted web forms or email.
      </p>
    ),
  },
  {
    heading: 'Your Privacy Choices and Rights',
    content: (
      <p>
        Depending on where you are located, you may have the right to request
        access to, correction of, or deletion of personal information you have
        provided to us, or to opt out of non-essential business communications.
        To submit a privacy request, email{' '}
        <a className="inline-link" href="mailto:info@pfin-foundation.com">
          info@pfin-foundation.com
        </a>{' '}
        with sufficient detail for us to identify and respond to your request.
        We may need to verify your identity before fulfilling certain requests.
      </p>
    ),
  },
  {
    heading: 'Third-Party Websites',
    content: (
      <p>
        This website may link to third-party services such as Google Maps or
        external scheduling and payment platforms. PFIN Services is not
        responsible for the privacy practices, content, or security of external
        websites. We encourage you to review the privacy policies of any
        third-party site you visit.
      </p>
    ),
  },
  {
    heading: "Children's Privacy",
    content: (
      <p>
        This website and all PFIN Services offerings are intended exclusively
        for business owners, executives, and organizational teams. We do not
        knowingly collect personal information from individuals under the age of
        18. If you believe a minor has provided us with personal information,
        please contact{' '}
        <a className="inline-link" href="mailto:info@pfin-foundation.com">
          info@pfin-foundation.com
        </a>{' '}
        so we can delete it promptly.
      </p>
    ),
  },
  {
    heading: 'Changes to This Policy',
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our website, services, or legal requirements. Updates will be posted
        on this page with a revised Effective Date.
      </p>
    ),
  },
];

const termsSections = [
  {
    heading: 'Acceptance of Terms',
    content: (
      <p>
        By accessing or using this website operated by PFIN Services
        (Performance &amp; Firm Integration), you agree to be bound by these
        Terms and Conditions and our Privacy Policy. If you do not agree to
        these terms, please refrain from using this website.
      </p>
    ),
  },
  {
    heading: 'Scope of Services',
    content: (
      <p>
        PFIN Services is a for-profit B2B management consulting firm offering
        information and inquiries regarding Tailored Executive Advisory,
        Executive Roundtables &amp; Team Briefings, and the Executive Playbook
        Vault. Information on this website is provided for general informational
        purposes only. Any paid consulting, advisory, briefing, or subscription
        engagement is governed by a separate written agreement, statement of
        work, or checkout terms executed between PFIN Services and the client.
      </p>
    ),
  },
  {
    heading: 'No Legal, Tax, or Financial Advice',
    content: (
      <p>
        All website content, operational frameworks, standard operating
        procedures (SOPs), briefings, and playbook resources are designed solely
        for general business management and organizational purposes. Nothing on
        this website or in our general materials constitutes legal, tax,
        accounting, investment, fiduciary, or certified financial advice. You
        should consult appropriately licensed professionals regarding legal,
        regulatory, or financial matters specific to your business.
      </p>
    ),
  },
  {
    heading: 'Executive Playbook Vault & Digital Resources',
    content: (
      <p>
        Where access to the Executive Playbook Vault or supplementary digital
        resources is made available, access is granted as a limited,
        non-exclusive, non-transferable, revocable license for internal business
        use by the authorized subscriber or organization. You may not copy,
        resell, redistribute, sublicense, publish, or share Vault materials
        outside your authorized team without prior written consent from PFIN
        Services. Checkout, billing, and account provisioning shown on this
        website remain illustrative placeholders until connected to a live
        provider.
      </p>
    ),
  },
  {
    heading: 'Intellectual Property',
    content: (
      <p>
        All content on this website—including text, graphics, visual layouts,
        branding, the PFIN Services name, heraldic crest, frameworks, SOPs, and
        other materials—is owned by or licensed to PFIN Services and protected
        by applicable intellectual property laws. Unauthorized reproduction,
        modification, distribution, or commercial exploitation is prohibited
        without our express written permission.
      </p>
    ),
  },
  {
    heading: 'Acceptable Use and Submissions',
    content: (
      <>
        <p>When using this website, you agree that you will not:</p>
        <ul>
          <li>
            Use the site for any unlawful, fraudulent, or harmful purpose.
          </li>
          <li>
            Attempt to disrupt, probe, gain unauthorized access to, or interfere
            with website functionality or security.
          </li>
          <li>
            Submit false, misleading, or unauthorized third-party information
            through our contact channels.
          </li>
          <li>
            Scrape, harvest, or systematically extract website content or
            contact data without written authorization.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Confidentiality',
    content: (
      <p>
        Submitting a general inquiry through this website or sending an
        unsolicited email to{' '}
        <a className="inline-link" href="mailto:info@pfin-foundation.com">
          info@pfin-foundation.com
        </a>{' '}
        does not by itself establish a consulting relationship or a binding
        non-disclosure agreement. Confidentiality obligations for client
        engagements are governed strictly by signed agreements entered into with
        PFIN Services. Please refrain from submitting proprietary secrets or
        sensitive personal data prior to executing a formal agreement.
      </p>
    ),
  },
  {
    heading: 'Third-Party Links and Services',
    content: (
      <p>
        This website may include links to external websites or third-party
        services (such as Google Maps for location directions). These links are
        provided for convenience only. PFIN Services does not control, endorse,
        or assume responsibility for the content, availability, or practices of
        any third-party site or service.
      </p>
    ),
  },
  {
    heading: 'Disclaimer of Warranties & No Guaranteed Outcomes',
    content: (
      <p>
        This website and its content are provided on an &ldquo;as is&rdquo; and
        &ldquo;as available&rdquo; basis without warranties of any kind, whether
        express or implied, including implied warranties of merchantability,
        fitness for a particular purpose, or non-infringement. Business
        performance, revenue, operational results, and organizational outcomes
        depend on many factors outside our control; PFIN Services makes no
        guarantee of specific results from the use of this website or our
        general frameworks.
      </p>
    ),
  },
  {
    heading: 'Limitation of Liability',
    content: (
      <p>
        To the maximum extent permitted by applicable law, PFIN Services and its
        principals, employees, contractors, and affiliates shall not be liable
        for any indirect, incidental, special, consequential, or punitive
        damages, or any loss of profits, revenue, data, or goodwill arising out
        of or related to your use of—or inability to use—this website or its
        content. For any claim arising out of a paid engagement, liability shall
        be governed by and limited in accordance with the applicable written
        client agreement.
      </p>
    ),
  },
  {
    heading: 'Indemnification',
    content: (
      <p>
        You agree to indemnify and hold harmless PFIN Services and its
        principals, affiliates, and service providers from and against any
        claims, liabilities, damages, losses, and reasonable expenses arising
        out of your misuse of this website, your violation of these Terms and
        Conditions, or your infringement of any third-party right.
      </p>
    ),
  },
  {
    heading: 'Governing Law',
    content: (
      <p>
        These Terms and Conditions are governed by the laws of the State of
        Wyoming, United States, without regard to its conflict-of-law
        principles, unless a separate written client agreement specifies
        otherwise.
      </p>
    ),
  },
  {
    heading: 'Changes to These Terms',
    content: (
      <p>
        We may revise these Terms and Conditions from time to time by posting an
        updated version on this page with a new Effective Date. Continued use of
        the website after changes are posted constitutes acceptance of the
        updated terms.
      </p>
    ),
  },
];

export function PrivacyPolicy({ go }) {
  return (
    <LegalLayout
      eyebrow="LEGAL & PRIVACY"
      title={
        <>
          Privacy <em>Policy</em>
        </>
      }
      subtitle="How PFIN Services handles inquiry information, direct communications, and website privacy."
      effectiveDate="December 22, 2026"
      sections={privacySections}
      go={go}
      otherLabel="Terms and Conditions"
      otherPage="terms"
    />
  );
}

export function TermsAndConditions({ go }) {
  return (
    <LegalLayout
      eyebrow="LEGAL & GOVERNANCE"
      title={
        <>
          Terms &amp; <em>Conditions</em>
        </>
      }
      subtitle="The terms governing access to and use of the PFIN Services website, frameworks, and service inquiries."
      effectiveDate="December 22, 2026"
      sections={termsSections}
      go={go}
      otherLabel="Privacy Policy"
      otherPage="privacy"
    />
  );
}
