import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, sans-serif;
        font-weight: 600;
      }

      .font-body {
        font-family: 'Inter', system-ui, sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, sans-serif;
        font-weight: 600;
      }
    `,
    }}
  />
);

const Privacy = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const [showAllSections, setShowAllSections] = useState(false);

  const termsData = [
    {
      title: '1. Definitions',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Personal Information</strong> means data that directly or indirectly identifies an
              individual, including but not limited to: name, postal address, telephone number, email ID,
              billing details, and delivery address.
            </p>
          </div>
          <div>
            <p>
              <strong>Sensitive Personal Data</strong> includes, without limitation:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Passwords and authentication tokens;</li>
              <li>Payment details such as bank account numbers, credit/debit card information;</li>
              <li>Biometric identifiers (where applicable, e.g., digital signatures);</li>
              <li>
                Government-issued identification details required for customs, KYC, or B2B partnerships.
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Usage Data</strong> refers to information collected automatically through use of the
              Platform, such as:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>IP address and geolocation (city/country level);</li>
              <li>Browser and device identifiers;</li>
              <li>Clickstream data, pages visited, session duration;</li>
              <li>Referrer URLs and exit points.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Cookies</strong> are small data files stored on your device to recognize your
              preferences, login details, and browsing patterns, enhancing user experience and enabling
              analytics/marketing.
            </p>
          </div>
          <div>
            <p>
              <strong>Data Controller</strong> means Yral Foods, which determines the purposes and means of
              processing your Personal Data.
            </p>
          </div>
          <div>
            <p>
              <strong>Data Processor</strong> means third parties who process Personal Data on behalf of Yral
              Foods, including couriers, payment gateways, hosting providers, and customer support systems.
            </p>
          </div>
          <div>
            <p>
              <strong>Data Subject</strong> means you, the individual whose Personal Data is being processed.
            </p>
          </div>
          <div>
            <p>
              <strong>Applicable Law</strong> means all privacy, data protection, and consumer laws in your
              jurisdiction.
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '2. Scope of Policy',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>This Policy applies to:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Visitors browsing the Platform without logging in;</li>
              <li>Registered customers placing orders;</li>
              <li>B2B customers signing wholesale contracts;</li>
              <li>Users interacting with customer support via phone, email, or chat;</li>
              <li>Individuals participating in surveys, loyalty schemes, or promotional events.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>This Policy does not cover:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Third-party websites or apps linked from our Platform;</li>
              <li>Independent collection by couriers, payment providers, or customs authorities;</li>
              <li>Offline collection at trade fairs, physical events, or phone orders outside the Platform.</li>
            </ul>
          </div>
          <div>
            <p>
              This Policy ensures that in case of conflict between this Policy and local laws, the more
              protective standard for the consumer shall apply.
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '3. Information We Collect',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <h4 className="font-heading text-lg mb-2">Personal Information</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Identity Information</strong> — full name, gender (optional), date of birth (optional);
              </li>
              <li>
                <strong>Contact Information</strong> — email ID, mobile number, alternate phone,
                residential/shipping address;
              </li>
              <li>
                <strong>Payment Information</strong> — card type, masked card number, UPI ID, transaction
                references;
              </li>
              <li>
                <strong>Customs Documentation</strong> — passport number, tax identification, or business
                license (for wholesale);
              </li>
              <li>
                <strong>Communication Preferences</strong> — opt-in/opt-out flags for email, SMS, WhatsApp,
                push notifications.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Usage Data</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Technical Information</strong> — browser type, device OS, version, and unique device
                identifiers;
              </li>
              <li>
                <strong>Log Data</strong> — time/date of visits, session duration, navigation paths;
              </li>
              <li>
                <strong>Location Data</strong> — approximate country/city inferred via IP;
              </li>
              <li>
                <strong>Interaction Data</strong> — clicks, scrolling, search terms used within the Platform.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Cookies &amp; Similar Technologies</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Essential Cookies</strong> — authentication, checkout;
              </li>
              <li>
                <strong>Functional Cookies</strong> — preferred language, currency display, saved cart items;
              </li>
              <li>
                <strong>Performance/Analytics Cookies</strong> — Google Analytics, internal metrics;
              </li>
              <li>
                <strong>Marketing Cookies</strong> — Facebook Pixel, remarketing tags, affiliate links.
              </li>
            </ul>
            <p>You may disable cookies via your browser, but essential functions (e.g., checkout) may not work properly.</p>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">B2B/Wholesale Information</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Registered company name, incorporation certificate;</li>
              <li>VAT/GST numbers;</li>
              <li>Authorized signatory’s details;</li>
              <li>Shipping licenses or special permits (where required).</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '4. How We Use Your Information',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <h4 className="font-heading text-lg mb-2">Order Fulfilment</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Confirm your order and payment;</li>
              <li>Pack and dispatch products;</li>
              <li>Share shipping data with couriers and customs;</li>
              <li>Provide order updates and tracking.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Customer Service</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Resolve complaints, returns, or queries;</li>
              <li>Provide live chat or email support;</li>
              <li>Verify your identity during calls or disputes.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Marketing &amp; Promotions</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Send promotional emails, newsletters, or discount codes;</li>
              <li>Deliver personalized offers based on browsing history;</li>
              <li>Run loyalty programs or referral campaigns.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Platform Improvement</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Identify navigation bottlenecks;</li>
              <li>Improve product recommendations;</li>
              <li>Detect fraud or unauthorized activity;</li>
              <li>Optimize checkout flow.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Legal Obligations</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Comply with FSSAI and customs requirements;</li>
              <li>Maintain invoices for taxation;</li>
              <li>Assist law enforcement upon valid request;</li>
              <li>Enforce our Terms &amp; Conditions.</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '5. Data Sharing & Disclosure',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <h4 className="font-heading text-lg mb-2">With Service Providers</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Payment Gateways</strong> — for secure card/UPI processing;
              </li>
              <li>
                <strong>Courier &amp; Logistics Partners</strong> — to deliver parcels and manage returns;
              </li>
              <li>
                <strong>IT Providers</strong> — hosting, cloud storage, database management;
              </li>
              <li>
                <strong>Customer Support Tools</strong> — ticketing, CRM systems.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">With B2B Partners</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Distribution channels;</li>
              <li>Bulk logistics providers;</li>
              <li>Financial auditors and compliance consultants.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Legal Requirements</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Government authorities for customs clearance;</li>
              <li>Tax and audit regulators;</li>
              <li>Courts in compliance with lawful orders.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-2">Business Transfers</h4>
            <p>
              In the event of acquisition, merger, restructuring, or sale of assets, customer data may be
              transferred as part of business continuity, subject to this Policy.
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '6. Data Security',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Data Security Practices</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Encryption</strong> — SSL/TLS for data in transit; AES-256 for sensitive storage;
              </li>
              <li>
                <strong>PCI-DSS Certified Payment Processing</strong> — secure credit/debit card transactions;
              </li>
              <li>
                <strong>Network Security</strong> — firewalls, intrusion detection, anti-malware;
              </li>
              <li>
                <strong>Access Controls</strong> — role-based employee access, regular password rotation.
              </li>
            </ul>
          </div>

          <p>
            <strong>Security Disclaimer</strong> — Despite precautions, no system is fully immune to breaches.
            Customers acknowledge the risks of internet-based transmissions.
          </p>

          <div>
            <p>
              <strong>Data Breach Protocol</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers will be notified within 72 hours of detection;</li>
              <li>Regulators will be informed as required;</li>
              <li>Corrective actions will be taken (patching, audits, system hardening).</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '7. Data Retention',
      content: (
        <div className="space-y-4 font-body">
          <h4 className="font-heading text-lg mb-2">General Principles</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>Yral Foods retains Personal Information only as long as necessary to fulfil outlined purposes.</li>
            <li>Retention duration depends on purpose, legal obligations, and risk considerations.</li>
          </ul>

          <h4 className="font-heading text-lg mb-2">Retention Periods</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Order Records</strong> — minimum 7 years (tax laws);
            </li>
            <li>
              <strong>Customer Accounts</strong> — retained until deactivated;
            </li>
            <li>
              <strong>Marketing Preferences</strong> — until consent is withdrawn;
            </li>
            <li>
              <strong>Customer Support Logs</strong> — 2 years from resolution;
            </li>
            <li>
              <strong>Cookies &amp; Analytics Data</strong> — deleted/anonymized within 26 months.
            </li>
          </ul>

          <h4 className="font-heading text-lg mb-2">Anonymization</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>Trend analysis;</li>
            <li>Service improvement;</li>
            <li>Fraud detection and prevention.</li>
          </ul>

          <h4 className="font-heading text-lg mb-2">B2B Data</h4>
          <p>Wholesale contracts may be stored up to 10 years for audit and compliance.</p>
        </div>
      ),
    },

    {
      title: '8. Your Rights',
      content: (
        <div className="space-y-4 font-body">
          <p>Depending on the jurisdiction, you may have the following rights:</p>

          <div>
            <p>
              <strong>Right of Access</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may request a copy of the data we hold about you.</li>
              <li>Response time: 30 days (extendable in complex cases).</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Rectification</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may correct inaccurate or incomplete data.</li>
              <li>Certain updates can be made from your account dashboard.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Erasure (Right to be Forgotten)</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may request deletion of your personal data.</li>
              <li>
                Exceptions include:
                <ul className="list-disc pl-6 space-y-1">
                  <li>Tax compliance records;</li>
                  <li>Pending legal disputes;</li>
                  <li>Fraud-prevention history.</li>
                </ul>
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Restriction</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>If data accuracy is contested;</li>
              <li>If processing is unlawful but deletion is opposed;</li>
              <li>If Yral no longer needs data, but you need it for legal claims.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Data Portability</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may request your data in machine-readable format.</li>
              <li>Applies only to electronically processed data you provided.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Withdraw Consent</strong>
            </p>
            <p>You may opt out of marketing anytime via:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Unsubscribe links;</li>
              <li>Email to support@yralfoods.com.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Right to Object</strong>
            </p>
            <p>You may object to processing based on legitimate interests.</p>
          </div>

          <div>
            <p>
              <strong>Right to Complaint</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>GDPR Supervisory Authority (EU);</li>
              <li>ICO (UK);</li>
              <li>FTC or State Attorneys General (US);</li>
              <li>OPC (Canada);</li>
              <li>OAIC (Australia);</li>
              <li>IT Ministry (India).</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '9. International Data Transfers',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Global Nature of Services</strong>
            </p>
            <p>
              Yral Foods operates from India but serves customers worldwide. Data may be processed in multiple
              jurisdictions.
            </p>
          </div>

          <div>
            <p>
              <strong>Safeguards for Transfers</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Encryption in transit (SSL/TLS);</li>
              <li>Encryption at rest (AES-256);</li>
              <li>Standard Contractual Clauses (GDPR);</li>
              <li>Vendor compliance audits.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Local Government Access</strong>
            </p>
            <p>
              By using the Platform, you acknowledge that some governments may request lawful access to your
              data (e.g., US CLOUD Act).
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '10. Cookies & Tracking Technologies',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Types of Cookies</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Essential Cookies</strong> — enable login, cart retention, secure checkout.
              </li>
              <li>
                <strong>Functional Cookies</strong> — store preferences such as delivery address, default
                language.
              </li>
              <li>
                <strong>Analytics Cookies</strong> — used by Google Analytics, Hotjar, etc.
              </li>
              <li>
                <strong>Marketing Cookies</strong> — retarget users on Facebook, Instagram, and Google Ads.
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Third-Party Cookies</strong>
            </p>
            <p>Placed by service providers:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Google (Analytics/Ads);</li>
              <li>Facebook/Meta (Pixel);</li>
              <li>Payment gateways (fraud prevention).</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Your Choices</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You can block cookies via browser settings.</li>
              <li>Blocking essential cookies may disable checkout or login.</li>
              <li>
                <strong>For ad preferences:</strong>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    Visit{' '}
                    <a
                      href="https://adssettings.google.com/"
                      className="text-blue-600 underline"
                    >
                      Google Ads Settings
                    </a>
                    .
                  </li>
                  <li>
                    Visit{' '}
                    <a
                      href="https://youradchoices.com/"
                      className="text-blue-600 underline"
                    >
                      YourAdChoices
                    </a>
                    .
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Retention</strong>
            </p>
            <p>Analytics cookies are retained for 26 months; marketing cookies per third-party provider policies.</p>
          </div>
        </div>
      ),
    },

    {
      title: '11. Children’s Data',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>No Service to Minors</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Our Platform is not designed for users under 18.</li>
              <li>If discovered, accounts will be terminated and data deleted.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Parental Responsibility</strong>
            </p>
            <p>
              Parents/guardians must supervise minors. If data is submitted inadvertently, contact us
              immediately at{' '}
              <a href="mailto:support@yralfoods.com" className="text-blue-600 underline">
                support@yralfoods.com
              </a>
              .
            </p>
          </div>

          <div>
            <p>
              <strong>Legal Compliance</strong>
            </p>
            <p>We comply with COPPA (US), GDPR-K (EU minors), and similar frameworks.</p>
          </div>
        </div>
      ),
    },

    {
      title: '12. External Links & Third-Party Sites',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Scope</strong>
            </p>
            <p>The Platform may contain links to third-party websites or apps.</p>
          </div>

          <div>
            <p>
              <strong>Disclaimer</strong>
            </p>
            <p>We are not responsible for the privacy practices, security, or content of external sites.</p>
          </div>

          <div>
            <p>
              <strong>User Caution</strong>
            </p>
            <p>Before submitting data to third-party sites, review their privacy policies.</p>
          </div>
        </div>
      ),
    },

    {
      title: '13. Third-Party Advertising & Analytics',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Advertising Partners</strong>
            </p>
            <p>We may partner with ad networks that collect anonymized browsing data.</p>
          </div>

          <div>
            <p>
              <strong>Use of Data</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Deliver interest-based ads;</li>
              <li>Measure campaign effectiveness;</li>
              <li>Prevent ad fraud.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Opt-Out Options</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <a
                  href="https://www.networkadvertising.org/"
                  className="text-blue-600 underline"
                >
                  Network Advertising Initiative
                </a>
              </li>
              <li>Device-level ad preferences</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Analytics Tools</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Google Analytics</li>
              <li>Meta Business Suite Insights</li>
              <li>Internal tracking dashboards</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Data Sharing Limits</strong>
            </p>
            <p>
              We do not sell Personal Data to advertisers. Only anonymized, aggregated usage statistics are
              shared.
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '14. Data Accuracy & Customer Obligations',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Accuracy of Information</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Customers are responsible for ensuring all Personal Information provided is accurate, current,
                and complete.
              </li>
              <li>
                Inaccurate details (e.g., wrong delivery address) may result in failed deliveries or
                additional fees.
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Updating Information</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may review and update your information via your account dashboard.</li>
              <li>B2B customers must provide updated tax IDs or permits before shipments are cleared.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Security Obligations</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers must maintain confidentiality of account credentials.</li>
              <li>Leaving devices unattended or sharing accounts increases risk.</li>
              <li>Any misuse originating from your account is presumed authorized unless reported.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Customer Cooperation</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers must cooperate when documentation is needed for customs or fraud checks.</li>
              <li>Failure to provide required information may delay or cancel orders.</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '15. Data Subject Rights',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Right to Restrict Processing</strong>
            </p>
            <p>You may restrict us from processing data for marketing while allowing us to retain it for compliance.</p>
          </div>

          <div>
            <p>
              <strong>Jurisdiction-Specific Rights</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>EU/UK</strong>: GDPR Articles 15–22 apply.
              </li>
              <li>
                <strong>California (USA)</strong>: CCPA grants the right to opt out of sale of data.
              </li>
              <li>
                <strong>Canada</strong>: PIPEDA requires meaningful consent for processing.
              </li>
              <li>
                <strong>Australia</strong>: Privacy Act grants the right to anonymity in some interactions.
              </li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '16. International Transfers & Safeguards',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Nature of Transfers</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Data may be transferred to servers or processors outside your home country, including India,
                the USA, and Singapore.
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Safeguards</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Standard Contractual Clauses (SCCs);</li>
              <li>Binding Corporate Rules (where applicable);</li>
              <li>Encryption protocols during transit and storage.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Customer Acknowledgment</strong>
            </p>
            <p>
              By using the Platform, you acknowledge that some jurisdictions may have less stringent privacy
              laws.
            </p>
          </div>
        </div>
      ),
    },

    {
      title: '17. Security Practices',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Organizational Measures</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Privacy training for employees;</li>
              <li>Confidentiality agreements with staff and vendors;</li>
              <li>Background verification of employees handling sensitive data.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Technical Measures</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Encryption: TLS for in-transit, AES-256 for at-rest data;</li>
              <li>Firewalls &amp; IDS: real-time monitoring of attacks;</li>
              <li>Access Logs: monitoring of staff access to sensitive systems;</li>
              <li>Two-Factor Authentication for admin logins.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Audit &amp; Monitoring</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Regular third-party penetration testing;</li>
              <li>Security audits under ISO 27001 frameworks;</li>
              <li>Periodic review of vendor compliance.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Incident Management</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Detection through monitoring tools;</li>
              <li>Containment and forensic investigation;</li>
              <li>Notification to users within 72 hours (GDPR standard).</li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '18. Grievance Redressal & Customer Support',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Customer Support Desk</strong>
            </p>
            <p>Email: support@yralfoods.com</p>
            <p>Contact: [+91-XXXXXXXXXX]</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Acknowledgement</strong>: within 4 hours (Business Days).
              </li>
              <li>
                <strong>Resolution Target</strong>: 2–5 Business Days for ordinary issues.
              </li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Refund/Return Support</strong>
            </p>
            <p>Refunds or coupon credits are processed within 7–10 Business Days post-approval.</p>
          </div>

          <div>
            <p>
              <strong>Grievance Officer (India)</strong>
            </p>
            <p>Name: [Insert Name]</p>
            <p>Email: [Insert Email]</p>
            <p>Address: [Insert Office Address]</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Acknowledgement</strong>: within 24 hours.
              </li>
              <li>
                <strong>Resolution/Status</strong>: within 15 Business Days.
              </li>
            </ul>
          </div>
        </div>
      ),
    },

    {
      title: '19. Amendments to Privacy Policy',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Right to Modify</strong>
            </p>
            <p>Yral Foods reserves the right to amend this Policy periodically.</p>
          </div>

          <div>
            <p>
              <strong>Notification of Changes</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Minor changes will be updated on the Platform with a revised Effective Date.</li>
              <li>Material changes may be communicated via email, SMS, or website banners.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Customer Consent</strong>
            </p>
            <p>Continued use of the Platform post-changes constitutes acceptance.</p>
          </div>
        </div>
      ),
    },

    {
      title: '20. Governing Law & Dispute Resolution',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>This Privacy Policy shall be governed by the laws of India.</p>
            <p>
              Disputes shall fall under the exclusive jurisdiction of the courts in New Delhi, India, subject
              to applicable consumer protection carve-outs for international users.
            </p>
            <p>Yral Foods encourages resolution through negotiation or mediation before litigation.</p>
            <p>
              For B2B clients, disputes may be referred to binding arbitration under the Arbitration and
              Conciliation Act, 1996.
            </p>
          </div>
        </div>
      ),
    },
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const toggleAllSections = () => {
    setShowAllSections(!showAllSections);
    if (!showAllSections) {
      const allSections = {};
      termsData.forEach((_, index) => {
        allSections[index] = true;
      });
      setExpandedSections(allSections);
    } else {
      setExpandedSections({});
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white font-body pt-18 lg:pt-5">
      <GlobalStyles />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-heading text-gray-900 mb-4 text-center">
          Privacy Policy
        </h1>
        <div className="bg-[#FFF6EB] border-l-4 border-[#FE9D42] p-4 mb-6">
          <p className="text-[#FE9D42] font-highlight">
            <strong>Effective Date:</strong> [4.11.2025]
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-gray-50 p-6 rounded-lg mb-6 ">
          <p className="text-gray-700 leading-relaxed mb-4 ">
            Yral Foods (Company, we, our, us) places the highest priority on protecting the privacy, dignity,
            and trust of our customers (you, your, User, or Customer). This Privacy Policy explains in detail
            the categories of information we collect, the lawful bases for processing, the ways in which such
            information is used, shared, retained, and protected, and the rights and choices available to you
            under applicable laws.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            By continuing to use our website, mobile application, or related services (collectively, the
            Platform), you acknowledge that you have read, understood, and agreed to this Privacy Policy.
          </p>
          <p className="text-sm text-gray-600">
            This Policy is issued in compliance with the following frameworks:
          </p>
          <ul className="list-disc pl-6 text-sm text-gray-600 space-y-1">
            <li>Information Technology Act, 2000 (India);</li>
            <li>
              Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data
              or Information) Rules, 2011;
            </li>
            <li>Consumer Protection Act, 2019;</li>
            <li>Food Safety and Standards Act, 2006;</li>
            <li>General Data Protection Regulation (GDPR) — applicable to EU/EEA customers;</li>
            <li>UK Data Protection Act 2018;</li>
            <li>United States Federal and State Privacy Laws (including CCPA for California residents);</li>
            <li>PIPEDA (Canada);</li>
            <li>Privacy Act 1988 (Australia).</li>
          </ul>
        </div>
      </div>

      {/* Terms Sections */}
      <div className="space-y-4">
        {termsData.map((section, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(index)}
              className="w-full flex items-center cursor-pointer justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
            >
              <h3 className="text-lg font-heading text-gray-900">{section.title}</h3>
              {expandedSections[index] ? (
                <ChevronUp className="text-[#FE9D42] flex-shrink-0" size={20} />
              ) : (
                <ChevronDown className="text-[#FE9D42] flex-shrink-0" size={20} />
              )}
            </button>

            {expandedSections[index] && (
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="text-gray-700 leading-relaxed">{section.content}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Privacy;
