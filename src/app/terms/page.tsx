import Link from "next/link";
import InfoPage, { LastUpdated, LegalSection } from "@/components/InfoPage";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Terms of Service - PrintMyCase",
  description: "The terms that apply when you use PrintMyCase and order a custom case.",
});

export default function TermsPage() {
  return (
    <InfoPage
      narrow
      eyebrow="Legal"
      title="Terms of Service"
      intro="Please read these terms before you order. By using PrintMyCase or placing an order, you agree to them."
    >
      <LastUpdated date="20 December 2026" />

      <LegalSection id="about" title="1. About these terms">
        <p>
          These terms apply to your use of the PrintMyCase website and to every order you
          place with us. If you do not agree with them, please do not use the site.
        </p>
      </LegalSection>

      <LegalSection id="account" title="2. Your account">
        <p>
          You can design a case without an account, but you need one to check out. You are
          responsible for keeping your login details safe and for everything done through
          your account. Accounts are provided through our sign-in provider, Kinde.
        </p>
      </LegalSection>

      <LegalSection id="your-images" title="3. The images you upload">
        <ul>
          <li>
            You must own the images you upload or have permission to use them. Do not upload
            images that infringe someone else&apos;s copyright, trademark or privacy.
          </li>
          <li>
            We will not print images that are illegal, hateful, violent or sexually explicit.
            We may cancel and refund any order that breaks this rule.
          </li>
          <li>
            You keep all rights to your images. You give us permission to store, crop and
            print them only to make and deliver your order.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="orders" title="4. Orders and pricing">
        <ul>
          <li>Prices are shown in Indian rupees (INR) and include the options you choose.</li>
          <li>
            An order is confirmed once payment succeeds and you receive our confirmation
            email.
          </li>
          <li>
            Because every case is printed to order, we cannot change or cancel an order once
            it has gone into production.
          </li>
          <li>
            The preview is a close guide, but small differences in colour and crop between
            your screen and the printed case are normal.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="payment" title="5. Payment">
        <p>
          Payments are processed securely by Stripe. We never see or store your full card
          details.
        </p>
      </LegalSection>

      <LegalSection id="shipping" title="6. Shipping">
        <p>
          We ship to the address you give at checkout. Delivery usually takes 4-5 days;
          this is an estimate, not a guarantee. You can follow your order in{" "}
          <Link href="/account/orders">My orders</Link>. Please check your address
          carefully, as we cannot redirect a parcel once it has shipped.
        </p>
      </LegalSection>

      <LegalSection id="returns" title="7. Returns, damage and the print guarantee">
        <ul>
          <li>
            As each case is personalised, we do not accept returns for a change of mind.
          </li>
          <li>
            If your case arrives damaged or misprinted, contact us within 14 days of
            delivery with a photo and your order number, and we will replace it for free.
          </li>
          <li>
            <strong>3 year print guarantee:</strong> if the print fades, peels or
            discolours under normal use within 3 years, we will replace the case for free.
            This does not cover drops, cuts or other accidental damage.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="liability" title="8. Liability">
        <p>
          Our cases are designed to protect your phone from everyday knocks, but we cannot
          guarantee they will prevent all damage. To the extent the law allows, our
          liability for any order is limited to the amount you paid for it. Nothing in these
          terms limits rights you have under consumer protection law.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="9. Changes to these terms">
        <p>
          We may update these terms from time to time. The version on this page applies to
          orders placed after the date shown above.
        </p>
      </LegalSection>

      <LegalSection id="law" title="10. Governing law">
        <p>These terms are governed by the laws of India.</p>
      </LegalSection>

      <LegalSection id="contact" title="11. Contact">
        <p>
          Questions about these terms? <Link href="/contact">Contact us</Link>. See also
          our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </InfoPage>
  );
}
