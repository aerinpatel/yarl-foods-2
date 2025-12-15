import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const Terms = () => {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const termsData = [
    {
      title: "1. Definitions",
      content: (
        <div className="space-y-3">
          <p><strong>Platform:</strong> The Yral Foods website, mobile application, and related online infrastructure enabling ordering, tracking, customer interaction, and content access.</p>
          <p><strong>Products:</strong> Indian packaged food items, including but not limited to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Dry snacks & namkeen</li>
            <li>Long shelf-life sweets (mithai, packaged desserts)</li>
            <li>Ready-to-eat and ready-to-cook meals (instant curries, meal kits)</li>
            <li>Spices, herbs, and blended masalas</li>
            <li>Dry fruits, seeds, pulses, and staples</li>
            <li>Breakfast items (poha, upma, mixes)</li>
            <li>Premium Indian tea & coffee</li>
          </ul>
          <p>All of which are FSSAI-certified, batch-tracked, and export-ready.</p>
          <p><strong>B2C Customers:</strong> Retail/individual buyers abroad purchasing for personal use.</p>
          <p><strong>B2B Customers:</strong> Wholesalers, distributors, supermarkets, and private label buyers who purchase in bulk for resale or institutional consumption.</p>
          <p><strong>Business Days:</strong> Monday to Friday, excluding Indian national/public holidays.</p>
          <p><strong>Force Majeure Events:</strong> Events beyond reasonable control, including natural disasters, pandemics, government embargoes, strikes, courier shutdowns, customs restrictions, political unrest, cyber-attacks, or IT outages.</p>
          <p><strong>User Content:</strong> Reviews, feedback, testimonials, comments, ratings, or other material posted by Users on the Platform.</p>
          <p><strong>Coupons/Store Credit:</strong> Digital credits issued in place of refunds, redeemable for future purchases.</p>
          <p><strong>Grievance Officer:</strong> The officer appointed to address user complaints and disputes as per the IT Act and Consumer Protection rules.</p>
        </div>
      )
    },
    {
      title: "2. Eligibility",
      content: (
        <div className="space-y-3">
          <p>You must be at least 18 years old (or the age of majority in your jurisdiction) to use the Platform.</p>
          <p>If acting on behalf of a legal entity (company, partnership, or institution), you represent and warrant that you are duly authorized to bind that entity to these Terms.</p>
          <p>By registering, you confirm that the data you provide is accurate, complete, and up to date. Providing false or misleading details may result in suspension or termination.</p>
          <p>Yral reserves the right to refuse access or cancel orders if you are ineligible, violate laws, or misuse the Platform.</p>
        </div>
      )
    },
    {
      title: "3. Company Overview",
      content: (
        <div className="space-y-3">
          <p>Yral Foods is an Indian food export brand specializing in authentic, FSSAI-certified packaged foods for overseas customers.</p>
          <p>We serve both:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>B2C customers:</strong> individuals craving Indian taste abroad</li>
            <li><strong>B2B customers:</strong> wholesalers, supermarkets, and private label partners needing bulk supply</li>
          </ul>
          <p><strong>Our USP:</strong> Products are supplied at original Indian MRP, eliminating inflated ethnic store prices abroad.</p>
          <p>We ship to the United Kingdom, the United States, Canada, and Australia, with expansion to Europe and the Middle East planned.</p>
          <p>Every Product is hygienically packed, shelf-stable, and compliant with Indian and international safety standards to preserve quality in transit.</p>
        </div>
      )
    },
    {
      title: "4. Product Information & Pricing",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Authenticity & Quality</h4>
            <p>All Products are sourced directly from recognized Indian manufacturers and trusted brands.</p>
            <p>Items are FSSAI-certified, labeled with expiry dates, and batch-tracked.</p>
            <p>Minor variations in packaging (fonts, colours, export labels) do not amount to defects.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Pricing Model</h4>
            <p>Products are priced strictly at the original Indian MRP.</p>
            <p>No hidden markups or artificial inflation.</p>
            <p>Promotional discounts, combo packs, and coupon codes may be offered, subject to specific terms.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Currency & Payments</h4>
            <p>Prices on the Platform are displayed in INR, with indicative conversions into other currencies.</p>
            <p>The final amount charged will be in your local currency as per your bank/payment provider's exchange rate.</p>
            <p>Customers acknowledge that their bank may apply foreign transaction fees, conversion margins, or taxes.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Corrections & Errors</h4>
            <p>Yral may correct typographical errors, misprints, stock inaccuracies, or pricing mistakes prior to acceptance.</p>
            <p>If changes affect your order, you will be given the choice of:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>A full refund (within 7–10 Business Days)</li>
              <li>A coupon/store credit of equal value</li>
              <li>A substitute Product, if available and acceptable to you</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "5. Orders & Payments",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Order Confirmation</h4>
            <p>Orders are confirmed only after full payment and issuance of a confirmation email/SMS.</p>
            <p>Yral is not obligated to fulfill pending or incomplete orders.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Payment Methods</h4>
            <p>We accept UPI, debit/credit cards, net banking, and approved international payment gateways.</p>
            <p>Payments are processed through PCI-DSS-compliant, SSL-encrypted gateways.</p>
            <p>Yral Foods does not store card numbers, CVV, or sensitive banking details.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Availability & Substitutions</h4>
            <p>Orders are subject to stock availability.</p>
            <p>If a Product is unavailable post-payment, you may choose between:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Refund within 7–10 Business Days</li>
              <li>Coupon/store credit (preferred for speed)</li>
              <li>A substitute Product of similar value</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "6. Shipping, Delivery & Customs",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Dispatch & Handling</h4>
            <p>Orders are dispatched within 72 hours of payment confirmation.</p>
            <p>Processing excludes weekends and public holidays.</p>
            <p>Special packaging is used for fragile or temperature-sensitive Products.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Delivery Timelines</h4>
            <p>Average delivery is 7–15 Business Days, depending on the country.</p>
            <p>Customs inspections, courier backlog, or local holidays may extend delivery.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Tracking</h4>
            <p>Tracking details are sent by email/SMS post-dispatch.</p>
            <p>Customers must monitor progress and ensure availability at delivery.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Customs Duties & Taxes</h4>
            <p>All import duties, VAT, GST, and clearance charges are borne by the customer.</p>
            <p>Yral Foods does not pre-collect such charges.</p>
            <p>Example: A UK customer may pay 20% VAT plus handling at delivery.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Undeliverable Parcels</h4>
            <p>Parcels returned due to wrong address, non-acceptance, or unpaid customs fees are not refundable.</p>
            <p>In such cases, goods may be liquidated or destroyed by couriers.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Delays Beyond Control</h4>
            <p>Yral is not liable for delays caused by:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customs inspections or seizures</li>
              <li>Strikes or labour disputes</li>
              <li>International holidays (e.g., Christmas, Diwali)</li>
              <li>Force Majeure Events</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "7. Returns, Refunds & Coupons",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Complaint Window</h4>
            <p>Customers must report damage, expiry, shortages, or incorrect items within 24 hours of delivery.</p>
            <p>Complaints lodged after this period may be rejected, unless exceptional circumstances are proven.</p>
            <p>The complaint window applies to both B2C and B2B orders, though wholesale partners may have separate contractual remedies.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Evidence Requirement</h4>
            <p>Complaints must include photographs or videos showing:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Outer carton and visible shipping label</li>
              <li>Inner packaging condition</li>
              <li>Damaged/expired/incorrect products with batch number and expiry date clearly visible</li>
            </ul>
            <p>Without sufficient evidence, Yral Foods reserves the right to decline claims.</p>
            <p>To protect against fraudulent complaints, Yral maintains dispatch photos/videos of every shipment.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Non-Returnable Products</h4>
            <p>The following cannot be returned unless defective on arrival:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Opened or partially used Products</li>
              <li>Temperature-sensitive goods (e.g., chocolates, ghee)</li>
              <li>Festival or seasonal specials (e.g., Diwali mithai boxes)</li>
              <li>Products not in original sealed packaging</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Resolution Options</h4>
            <p>On validation of a claim, Yral may provide:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Replacement Product shipped at no extra cost</li>
              <li>Refund to the original payment mode within 7–10 Business Days</li>
              <li>Coupon/Store Credit of equal value (preferred option for faster resolution)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Return Logistics</h4>
            <p>If Yral's error caused the issue (e.g., wrong item packed), we bear return costs.</p>
            <p>If the error is attributable to the customer (e.g., wrong address entered), the customer bears costs.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">B2B Returns</h4>
            <p>Wholesale customers may receive special return arrangements under signed contracts, including reverse logistics support, depending on volume.</p>
          </div>
        </div>
      )
    },
    {
      title: "8. User Accounts & Conduct",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Registration Data</h4>
            <p>Customers must provide accurate personal and delivery details.</p>
            <p>Duplicate, fake, or incomplete registrations may be deleted.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Security of Credentials</h4>
            <p>Users are responsible for safeguarding login credentials.</p>
            <p>Yral Foods is not responsible for misuse arising from compromised accounts.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Lawful Use</h4>
            <p>The Platform may not be used for fraudulent activity, abuse, hacking, scraping, or resale without consent.</p>
            <p>You agree not to upload malware, spam, or illegal content.</p>
            <p>B2B resale requires a separate written agreement with Yral Foods.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Suspension/Termination</h4>
            <p>Yral may suspend or terminate accounts for breach of these Terms.</p>
            <p>Repeat offenders may be blacklisted permanently.</p>
          </div>
        </div>
      )
    },
    {
      title: "9. User Content",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Ownership & License</h4>
            <p>Users retain ownership of reviews, feedback, and testimonials.</p>
            <p>By posting, you grant Yral a perpetual, royalty-free license to use content for marketing, improvement, or promotional purposes.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Content Standards</h4>
            <p>User Content must not:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Be false, defamatory, obscene, hateful, abusive, or illegal</li>
              <li>Infringe copyright, trademark, or privacy rights of third parties</li>
              <li>Contain spam, phishing links, or promotional solicitations</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Moderation</h4>
            <p>Yral may review, edit, or remove content at its discretion.</p>
            <p>Users remain legally responsible for their content.</p>
          </div>
        </div>
      )
    },
    {
      title: "10. Intellectual Property Rights",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Company Property</h4>
            <p>All logos, packaging artwork, product photographs, website text, graphics, and software are intellectual property of Yral Foods.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Limited License</h4>
            <p>Users are granted a limited, revocable, personal license to access the Platform. This excludes rights to reproduce, scrape, or resell our content.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Third-Party Marks</h4>
            <p>Brand names of Products remain the property of their respective manufacturers.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Enforcement</h4>
            <p>Any unauthorized use of Yral's intellectual property will attract legal remedies, including claims for damages.</p>
          </div>
        </div>
      )
    },
    {
      title: "11. Disclaimer of Warranties",
      content: (
        <div className="space-y-4">
          <div>
            <p>The Platform and Products are provided as is and as available.</p>
            <p>Yral disclaims all warranties, express or implied, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Merchantability</li>
              <li>Fitness for purpose</li>
              <li>Non-infringement</li>
              <li>Continuous error-free availability</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Specific Examples</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Packaging may differ between export and domestic versions</li>
              <li>Delivery timelines may extend due to customs inspection</li>
              <li>Photos shown are for representation; actual Products may vary</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "12. Limitation of Liability",
      content: (
        <div className="space-y-4">
          <div>
            <p>Yral Foods is not liable for indirect, incidental, consequential, or punitive damages, including lost profits or data.</p>
            <p>Our liability in all cases is limited to the order value actually paid by the customer.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Excluded Liabilities</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customs delays or seizures</li>
              <li>Delivery failures due to incorrect addresses</li>
              <li>Variations in taste/appearance due to transit</li>
              <li>Events beyond control (Force Majeure)</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "13. Indemnity",
      content: (
        <div className="space-y-4">
          <p>You agree to indemnify and hold harmless Yral, its officers, employees, and partners against claims, damages, or legal costs arising from:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Violation of these Terms</li>
            <li>Misuse of the Platform</li>
            <li>User Content infringing third-party rights</li>
            <li>Non-compliance with your country's import rules</li>
          </ul>
        </div>
      )
    },
    {
      title: "14. Compliance & International Use",
      content: (
        <div className="space-y-4">
          <p>Customers are responsible for ensuring compliance with local customs/import laws.</p>
          <p>Yral is not liable if Products are seized, delayed, or destroyed by authorities.</p>
          <p>Customers must cooperate with the documentation (ID, permits) required for customs clearance.</p>
          <p>We may decline orders to countries where food import is restricted.</p>
        </div>
      )
    },
    {
      title: "15. Force Majeure",
      content: (
        <div className="space-y-4">
          <p>Yral shall not be liable for failures caused by Force Majeure Events, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Natural disasters (floods, earthquakes, storms, fires)</li>
            <li>Pandemics or public health emergencies</li>
            <li>Labour strikes or courier shutdowns</li>
            <li>Government embargoes, export bans</li>
            <li>War, terrorism, or political unrest</li>
            <li>Cyber-attacks, IT system failures, or power blackouts</li>
          </ul>
          <p>Obligations are suspended during Force Majeure.</p>
          <p>If the event lasts beyond 30 days, either party may request cancellation with refunds (less actual shipping costs).</p>
        </div>
      )
    },
    {
      title: "16. Governing Law & Dispute Resolution",
      content: (
        <div className="space-y-4">
          <p>These Terms are governed by the laws of India.</p>
          <p>Jurisdiction lies with the courts of India.</p>
          <p>Parties must attempt good-faith negotiation before litigation.</p>
          <p>B2B disputes may be referred to binding arbitration in India under the Arbitration and Conciliation Act, 1996.</p>
          <p>International customers agree to submit to Indian jurisdiction unless their consumer laws mandate otherwise.</p>
        </div>
      )
    },
    {
      title: "17. Amendments & Severability",
      content: (
        <div className="space-y-4">
          <p>Yral may update these Terms periodically.</p>
          <p>Updates will be posted with the revised Effective Date.</p>
          <p>If any clause is unenforceable, the remainder continues in force.</p>
        </div>
      )
    },
    {
      title: "18. Notices & Communication",
      content: (
        <div className="space-y-4">
          <p>By using the Platform, you consent to receive communications from Yral via email, SMS, and app notifications.</p>
          <p>Official notices are sent to your registered email or phone.</p>
          <p>Customers must keep contact details updated.</p>
        </div>
      )
    },
    {
      title: "19. Grievance Redressal & Support",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-lg mb-2">Customer Support</h4>
            <p>Email: support@yralfoods.com</p>
            <p>Contact: [+91-XXXXXXXXXX]</p>
            <p>Acknowledgement: within 4 hours (Business Days)</p>
            <p>Resolution target: 2–5 Business Days</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Refund/Return Support</h4>
            <p>Refunds or coupon credits are issued within 7–10 Business Days of claim approval.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Grievance Officer</h4>
            <p>Name: [Insert Name]</p>
            <p>Email: [Insert Email]</p>
            <p>Address: [Insert Office Address]</p>
            <p>Acknowledgement: within 24 hours</p>
            <p>Resolution/Status: within 15 Business Days</p>
          </div>
        </div>
      )
    },
    {
      title: "20. Entire Agreement",
      content: (
        <div className="space-y-4">
          <p>These Terms, along with our Privacy Policy and Shipping & Returns Policy, form the entire agreement between Yral and the Customer.</p>
          <p>They supersede all prior communications.</p>
          <p>No waiver of rights is valid unless in writing signed by Yral.</p>
        </div>
      )
    },
  ];

  return (
    // 🟠 Outer wrapper: no padding logic here, just background & min height
    <div className="bg-white min-h-screen">
      {/* 🟢 Inner container: mobile-only top padding BEFORE "Terms & Conditions" */}
      <div className="max-w-7xl mx-auto p-6 pt-20 md:pt-8">
        {/* Header */}
        <div className="mb-8 ">
          <h1 className="text-3xl font-semibold font-[Poppins] text-gray-900 mb-4 text-center ">
            Terms & Conditions
          </h1>
          <div className="bg-[#FFF6EB] border-l-4 border-[#FE9D42] p-4 mb-6">
            <p className="text-[#FE9D42] font-[Manrope]">
              <strong>Effective Date:</strong> [4.11.2025]
            </p>
          </div>

          {/* Introduction */}
          <div className="bg-gray-50 p-6 rounded-lg mb-6 font-[Inter]">
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms & Conditions constitute a legally binding agreement between Yral Foods and the individual or entity accessing, using, or purchasing from the Yral Foods website, mobile application, or associated services (collectively, the Platform).
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              By using the Platform or purchasing Products, you acknowledge that you have read, understood, and accepted these Terms, along with our Privacy Policy and Shipping & Returns Policy, which are incorporated herein by reference.
            </p>
            <p className="text-sm text-gray-600">
              This document is prepared in compliance with the Information Technology Act, 2000, Consumer Protection Act, 2019, Food Safety and Standards Act, 2006, and relevant global standards including GDPR for EU users.
            </p>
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
                <h3 className="text-lg font-semibold font-[Poppins] text-gray-900">
                  {section.title}
                </h3>
                {expandedSections[index] ? (
                  <ChevronUp className="text-orange-600 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-orange-600 flex-shrink-0" size={20} />
                )}
              </button>

              {expandedSections[index] && (
                <div className="p-4 border-t border-gray-200 bg-white font-[Inter]">
                  <div className="text-gray-700 leading-relaxed">
                    {section.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Terms;
