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

const Return = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const [showAllSections, setShowAllSections] = useState(false);

  const termsData = [
    {
      title: '1. Definitions',
      content: (
        <div className="space-y-4 font-body">
          <p>
            <strong>Products</strong> means packaged Indian food items, including dry snacks, namkeen, long shelf-life sweets, ready-to-eat meals, ready-to-cook mixes, spices, masalas, dry fruits, seeds, breakfast items, and premium Indian tea and coffee.
          </p>
          <p>
            <strong>Dispatch</strong> means the act of handing over goods to the courier/logistics provider.
          </p>
          <p>
            <strong>Delivery</strong> means the transfer of possession of Products to the Customer at the shipping address provided.
          </p>
          <p>
            <strong>Business Days</strong> means Monday to Friday, excluding public holidays in India and the destination country.
          </p>
          <p>
            <strong>Courier Partners</strong> refers to third-party logistics companies contracted by Yral Foods.
          </p>
          <p>
            <strong>B2C Customers</strong> means retail customers purchasing for personal consumption.
          </p>
          <p>
            <strong>B2B Customers</strong> means wholesalers, distributors, or corporate buyers purchasing for resale or institutional use.
          </p>
          <p>
            <strong>Undeliverable Parcel</strong> means a shipment returned or abandoned due to incorrect address, refusal of acceptance, or unpaid customs duties.
          </p>
        </div>
      ),
    },
    {
      title: '2. Shipping Coverage',
      content: (
        <div className="space-y-4 font-body">
          <p>
            Yral Foods currently ships to the United Kingdom, the United States of America, Canada, Australia, and selected other international destinations.
          </p>
          <p>Service availability depends on courier coverage and import regulations of the destination country.</p>
          <div>
            <p>
              <strong>Orders may be declined if:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Food import is prohibited in your jurisdiction.</li>
              <li>Courier services are unavailable.</li>
              <li>Customs restrictions apply to specific products.</li>
            </ul>
          </div>
          <p>Yral Foods reserves the right to expand or restrict coverage without prior notice.</p>
        </div>
      ),
    },
    {
      title: '3. Order Processing & Dispatch',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Processing Timeline</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Orders are processed within 48–72 hours of payment confirmation.</li>
              <li>Orders placed on weekends or public holidays are processed on the next Business Day.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Dispatch Timeline</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Products are dispatched within 72 hours of order confirmation.</li>
              <li>Dispatch delays due to stock shortages or regulatory checks will be communicated promptly.</li>
            </ul>
          </div>

          <div>
            <p>
              <strong>Order Confirmation</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers receive an email/SMS confirmation upon order acceptance.</li>
              <li>Yral Foods is not obligated to ship until payment is received in full.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '4. Delivery Timelines',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Standard Timelines</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Delivery typically takes 7–15 Business Days, depending on the destination.</li>
              <li>For remote areas, delivery may extend beyond 20 Business Days.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Factors Affecting Delivery</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customs inspections, courier backlogs, or public holidays may cause delays.</li>
              <li>Yral Foods is not liable for delays caused by Force Majeure Events (natural disasters, strikes, pandemics, unrest).</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Estimated vs. Actual Delivery</strong>
            </p>
            <p>Delivery estimates are provided for guidance only; actual timelines may vary.</p>
          </div>
        </div>
      ),
    },
    {
      title: '5. Order Tracking',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Tracking Details</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Tracking numbers are shared by email/SMS once dispatch occurs.</li>
              <li>Customers are expected to monitor shipments using the provided tracking links.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Delivery Attempts</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Couriers typically attempt delivery 2–3 times.</li>
              <li>If undelivered, parcels may be held at courier facilities for a limited period.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Customer Responsibility</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers must ensure someone is available to receive deliveries.</li>
              <li>Yral Foods is not liable for missed deliveries due to customer unavailability.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '6. Shipping Charges',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Calculation of Charges</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Charges are calculated based on weight, dimensions, and destination country.</li>
              <li>Actual charges are displayed transparently at checkout.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Customs Duties & Taxes</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>All customs duties, VAT, GST, import taxes, and clearance fees are the sole responsibility of the customer.</li>
              <li>These charges are levied by destination authorities and are not collected by Yral Foods.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Undeliverable Parcels</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>If a parcel is returned due to unpaid duties, incorrect address, or refusal of acceptance:</li>
              <ul className="list-disc pl-10 space-y-1">
                <li>No refund will be issued for shipping charges.</li>
                <li>Products may be destroyed or liquidated as per the courier/customs rules.</li>
              </ul>
            </ul>
          </div>
          <div>
            <p>
              <strong>B2B-Specific Shipping</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Bulk shipments may require additional freight or palletization charges.</li>
              <li>Customers must arrange for any special documentation required for import clearance.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '7. Packaging & Handling',
      content: (
        <div className="space-y-4 font-body">
          <ul className="list-disc pl-6 space-y-1">
            <li>All Products are hygienically packed using industry-standard materials.</li>
            <li>Fragile or temperature-sensitive Products (e.g., chocolates, ghee) are packed with extra care.</li>
            <li>For B2B shipments, Products may be packed in cartons, pallets, or custom containers.</li>
            <li>Yral Foods documents each dispatch with photos/videos for proof of condition at handover.</li>
            <li>Responsibility for maintaining temperature or freshness during international transit lies with the courier, not Yral Foods.</li>
          </ul>
        </div>
      ),
    },
    {
      title: '8. Receiving & Inspecting Orders',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Inspection at Delivery</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers are expected to carefully inspect parcels immediately upon delivery.</li>
              <li>
                Inspection should include:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Outer packaging for tampering or damage</li>
                  <li>Shipping label and order details</li>
                  <li>Seals on individual products</li>
                </ul>
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Acknowledgement of Receipt</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Signing the courier delivery receipt constitutes acknowledgement of delivery in good condition, unless damage is reported within the complaint window.
              </li>
              <li>If parcels are refused due to visible damage, customers must clearly note the reason on the delivery slip.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Unattended Deliveries</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>If customers authorize “leave at doorstep” deliveries, Yral Foods is not liable for theft, spoilage, or loss.</li>
              <li>Responsibility passes once the courier marks the parcel as delivered.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '9. Complaint Window & Evidence Requirements',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Timing of Complaints</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>All complaints regarding missing, expired, incorrect, or damaged Products must be lodged within 24 hours of delivery.</li>
              <li>Complaints raised beyond 24 hours may be denied as Products may have been consumed, tampered with, or improperly stored.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Evidence Submission</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Customers must provide clear photographs and/or videos showing:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Outer shipping box with courier label</li>
                  <li>Inner packaging</li>
                  <li>Damaged or incorrect Products with batch numbers/expiry dates visible</li>
                </ul>
              </li>
              <li>Complaints submitted without visual evidence cannot be processed.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Yral Dispatch Verification</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Yral maintains dispatch photos/videos of every order prior to courier handover.</li>
              <li>These records are used to cross-verify complaints and prevent fraudulent claims.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Communication Channels</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Complaints must be submitted via:
                <ul className="list-disc pl-10 space-y-1">
                  <li>support@yralfoods.com</li>
                  <li>Registered phone/WhatsApp (where applicable)</li>
                  <li>Platform ticketing system</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '10. Returns & Replacements',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Eligibility for Returns</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Products are eligible for return, replacement, or coupons only if:
                <ul className="list-disc pl-10 space-y-1">
                  <li>They are received damaged, expired, or incorrect</li>
                  <li>They are in original, unopened, sealed condition</li>
                  <li>The claim is submitted within 24 hours with evidence</li>
                </ul>
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Non-Eligibility</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Returns are not accepted for:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Opened or partially used products</li>
                  <li>Perishable or temperature-sensitive goods (e.g., chocolates, ghee)</li>
                  <li>Seasonal or festival specials (e.g., Diwali sweets, Holi snacks)</li>
                  <li>Products without original seals or tampered packaging</li>
                </ul>
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Return Logistics</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>If the issue is Yral’s error, return shipping costs are borne by Yral.</li>
              <li>If the error is customer-related (e.g., wrong address provided), return costs are borne by the customer.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Replacement Timelines</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Once the claim is validated, replacements will be dispatched within 7 Business Days, subject to stock availability.</li>
              <li>If unavailable, a refund or coupon credit will be offered.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '11. Refunds & Coupons',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Refund Process</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Refunds (where approved) are initiated within 7–10 Business Days of claim approval.</li>
              <li>Refunds are credited back to the original payment method only.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Coupon/Store Credit Option</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Yral may issue coupon codes or store credit instead of refunds, redeemable for future purchases.</li>
              <li>
                Coupons:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Carry equal value to the claim</li>
                  <li>Are valid for 6 months</li>
                  <li>Can be combined with ongoing promotions (unless otherwise specified)</li>
                </ul>
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Refund Exceptions</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Refunds may be denied if:
                <ul className="list-disc pl-10 space-y-1">
                  <li>The complaint window (24 hours) is missed</li>
                  <li>Products show signs of tampering post-delivery</li>
                  <li>Evidence provided is insufficient</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '12. Non-Returnable & Restricted Items',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Categories of Non-Returnables</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Opened or partially consumed food items</li>
              <li>Products damaged due to customer mishandling or improper storage</li>
              <li>Temperature-sensitive items</li>
              <li>Festival/seasonal specials</li>
              <li>Products sold under clearance or final sale</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Health & Hygiene Clause</strong>
            </p>
            <p>For safety and hygiene reasons, food once opened cannot be resold or redistributed.</p>
          </div>
          <div>
            <p>
              <strong>Regulatory Restrictions</strong>
            </p>
            <p>Certain Products may not be returnable due to import/export regulations in destination countries.</p>
          </div>
        </div>
      ),
    },
    {
      title: '13. Cancellations',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Customer-Initiated Cancellations</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers may cancel orders only before dispatch.</li>
              <li>Once dispatched, orders cannot be cancelled.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Refunds for Cancellations</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Refunds for pre-dispatch cancellations are processed within 7–10 Business Days.</li>
              <li>Once courier booking is confirmed, cancellations may not be possible, as shipping costs are committed at that stage.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Yral-Initiated Cancellations</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Yral may cancel orders in cases of:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Payment failure or suspected fraud</li>
                  <li>Incorrect/unverifiable address details</li>
                  <li>Regulatory restrictions in the destination country</li>
                  <li>Stock unavailability</li>
                </ul>
              </li>
              <li>Customers will be informed promptly, and refunds/store credits will be issued.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '14. Bulk/B2B Orders',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Special Handling</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>B2B orders may involve special packaging, palletization, or documentation.</li>
              <li>Additional logistics charges may apply.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Inspection & Returns</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Bulk shipments must be inspected immediately upon arrival.</li>
              <li>Complaints must be submitted within 24 hours with photographic/video evidence.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Return Restrictions</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Due to scale and logistics, B2B returns are processed only for:
                <ul className="list-disc pl-10 space-y-1">
                  <li>Documented shortages</li>
                  <li>Visible major damages during transit</li>
                  <li>Incorrect items supplied</li>
                </ul>
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Dispute Resolution</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Disputes over B2B orders may be resolved through contract-specific terms.</li>
              <li>Arbitration in India may apply to significant commercial disputes.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '15. Force Majeure & Delivery Delays',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Definition of Force Majeure</strong>
            </p>
            <p>Force Majeure Events include, but are not limited to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Natural disasters (earthquakes, floods, storms, fires)</li>
              <li>Pandemics, epidemics, or public health emergencies</li>
              <li>Strikes, lockouts, or labor disputes affecting couriers</li>
              <li>Government embargoes, export bans, or sudden regulatory changes</li>
              <li>Civil unrest, riots, terrorism, or war</li>
              <li>IT breakdowns, cyber-attacks, and power outages</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Impact on Delivery</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Delivery timelines may be extended in the event of Force Majeure.</li>
              <li>Yral Foods shall not be liable for delays or failures caused by such events.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Customer Acknowledgment</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>By purchasing from Yral Foods, customers acknowledge that international shipping is inherently subject to uncontrollable risks.</li>
              <li>Customers agree that delays under Force Majeure do not constitute grounds for compensation or cancellation, unless otherwise mandated by law.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '16. Liability Limitations',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>General Disclaimer</strong>
            </p>
            <p>Yral Foods will use its best efforts to ensure timely and accurate delivery, but disclaims liability for indirect, incidental, or consequential damages.</p>
          </div>
          <div>
            <p>
              <strong>Specific Exclusions</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Wrong addresses provided by customers</li>
              <li>Unpaid customs duties/taxes resulting in parcel return</li>
              <li>Variations in taste/texture due to long-haul transit</li>
              <li>Delays at customs clearance or courier facilities</li>
              <li>Losses caused by Force Majeure Events</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Liability Cap</strong>
            </p>
            <p>In all cases, Yral’s maximum liability shall not exceed the value of the Products ordered.</p>
          </div>
        </div>
      ),
    },
    {
      title: '17. Customer Obligations',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Accurate Information</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers must provide complete, accurate, and updated shipping details.</li>
              <li>Orders with unverifiable addresses may be cancelled without liability.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Timely Complaints</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Complaints must be raised within 24 hours of delivery.</li>
              <li>Delayed complaints are deemed invalid.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Evidence Submission</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Photos/videos are mandatory for claims.</li>
              <li>Evidence must clearly show a product defect, damage, or shortage.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Customs Compliance</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers are responsible for paying all applicable customs duties, VAT, GST, and import taxes.</li>
              <li>Refusal to pay duties constitutes a breach of obligation; no refund will be issued.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Receipt of Delivery</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Customers must ensure someone is available to accept parcels.</li>
              <li>For unattended deliveries, liability passes once the courier marks the order as delivered.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '18. Non-Returnable Categories',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Festival Specials</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Products tied to cultural festivals (e.g., Diwali sweets, Rakhi hampers) are not returnable due to their seasonal nature.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Temperature-Sensitive Products</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Items such as chocolates, dairy-based sweets, and ghee may be affected by transit temperatures and cannot be returned.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Hygiene-Critical Goods</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Opened snacks, half-used spices, or tampered packets are strictly non-returnable.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Custom Orders</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Private-label B2B orders or customized assortments are final-sale and non-returnable.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '19. Refunds & Store Credit',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Refund Processing</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Refunds are processed within 7–10 Business Days post-approval.</li>
              <li>Bank or provider delays are outside Yral’s control.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Store Credit</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>In lieu of refunds, Yral may issue store credit/coupons equal to the claim value.</li>
              <li>Credits are valid for 6 months from issuance.</li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Refund Denial</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Refunds will not be provided if complaint is outside the 24-hour window.</li>
              <li>Refunds will not be provided if evidence is insufficient.</li>
              <li>Refunds will not be provided if products fall into non-returnable categories.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '20. Grievance Redressal & Customer Support',
      content: (
        <div className="space-y-4 font-body">
          <div>
            <p>
              <strong>Customer Support</strong></p>
            <p>Email: support@yralfoods.com</p>
            <p>Contact: [+91-XXXXXXXXXX]</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Acknowledgement</strong>: within 4 hours (Business Days)
              </li>
              <li>
                <strong>Resolution Target</strong>: 2–5 Business Days for ordinary issues
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Grievance Officer</strong></p>
            <p>Name: [Insert Name]</p>
            <p>Email: [Insert Email]</p>
            <p>Address: [Insert Office Address]</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Acknowledgement</strong>: within 24 hours
              </li>
              <li>
                <strong>Resolution/Status</strong>: within 15 Business Days
              </li>
            </ul>
          </div>
          <div>
            <p>
              <strong>Escalation</strong>
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>If dissatisfied, customers may escalate to local consumer protection authorities in their jurisdiction.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: '21. Governing Law & Dispute Resolution',
      content: (
        <div className="space-y-4 font-body">
          <ul className="list-disc pl-6 space-y-1">
            <li>This Policy is governed by the laws of India.</li>
            <li>Any disputes shall be subject to the exclusive jurisdiction of the courts in New Delhi, India, subject to consumer law carve-outs internationally.</li>
            <li>Yral encourages disputes to be resolved through negotiation, mediation, or arbitration before litigation.</li>
            <li>For B2B disputes, arbitration may be conducted in accordance with the Arbitration and Conciliation Act, 1996.</li>
          </ul>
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
      <div className="mb-8 ">
        <h1 className="text-3xl sm:text-4xl font-heading text-gray-900 mb-4 text-center ">
          Shipping &amp; Returns Policy
        </h1>

        <div className="bg-[#FFF6EB] border-l-4 border-[#FE9D42] p-4 mb-6">
          <p className="text-[#FE9D42] font-highlight">
            <strong>Effective Date:</strong> [4.11.2025]
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <p className="text-gray-700 leading-relaxed mb-4">
            This Shipping &amp; Returns Policy sets forth the terms and conditions governing the shipment,
            delivery, inspection, return, replacement, and refund of products purchased from Yral Foods by
            customers.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            By placing an order on our website, mobile application, or any other Platform operated by Yral
            Foods, you agree to the terms of this Policy in addition to our Terms &amp; Conditions and Privacy
            Policy.
          </p>
          <p className="text-sm text-gray-600">
            This Policy complies with the Consumer Protection Act, 2019, the Food Safety and Standards Act,
            2006, and applicable international consumer protection frameworks.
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

export default Return;
