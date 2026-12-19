import Link from "next/link";
import InfoPage, { LastUpdated, LegalSection } from "@/components/InfoPage";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Privacy Policy - PrintMyCase",
  description: "What personal data PrintMyCase collects, why, and the choices you have.",
});

export default function PrivacyPage() {
  return (
    <InfoPage
      narrow
      eyebrow="Legal"
      title="Privacy Policy"
      intro="We only collect what we need to make and deliver your case. This page explains what that is and how we use it."
    >
      <LastUpdated date="20 December 2026" />

      <LegalSection id="what-we-collect" title="1. What we collect">
        <ul>
          <li>
            <strong>Account details:</strong> your name and email address when you sign up.
          </li>
          <li>
            <strong>Profile details:</strong> the phone number and address you choose to
            save in your account.
          </li>
          <li>
            <strong>Order details:</strong> your case design, chosen options, shipping and
            billing addresses, and payment status.
          </li>
          <li>
            <strong>Your images:</strong> the photos you upload and the cropped version we
            print.
          </li>
          <li>
            <strong>Messages:</strong> what you send us through the contact form.
          </li>
        </ul>
        <p>We never receive or store your full card details.</p>
      </LegalSection>

      <LegalSection id="how-we-use-it" title="2. How we use it">
        <ul>
          <li>To create your account and sign you in.</li>
          <li>To print, ship and support your order.</li>
          <li>To send order confirmations and reply to your messages.</li>
          <li>To keep the site secure and working.</li>
        </ul>
        <p>We do not sell your personal data or use it for advertising.</p>
      </LegalSection>

      <LegalSection id="who-we-share-it-with" title="3. Who we share it with">
        <p>We use a few trusted services to run PrintMyCase. Each only gets what it needs:</p>
        <ul>
          <li>
            <strong>Kinde</strong> for sign-in and accounts.
          </li>
          <li>
            <strong>Stripe</strong> to take payments and collect your addresses at checkout.
          </li>
          <li>
            <strong>UploadThing</strong> to store the images you upload.
          </li>
          <li>
            <strong>Resend</strong> to send emails.
          </li>
          <li>
            <strong>Vercel</strong> to host the website.
          </li>
          <li>Our delivery partner, to ship your order.</li>
        </ul>
        <p>
          We may also share data if the law requires it. Some of these services store data
          outside India.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="4. Cookies and local storage">
        <p>We only use what the site needs to work:</p>
        <ul>
          <li>
            <strong>Sign-in cookies</strong> from Kinde keep you logged in.
          </li>
          <li>
            <strong>Local storage</strong> remembers the case you were designing if you are
            asked to log in before checkout.
          </li>
        </ul>
        <p>We do not use advertising or tracking cookies.</p>
      </LegalSection>

      <LegalSection id="retention" title="5. How long we keep it">
        <p>
          We keep order records for as long as we need them for your order, the print
          guarantee, and our tax and accounting obligations. You can delete your saved
          phone number and address from your <Link href="/account">account</Link> at any
          time.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" title="6. Your rights">
        <p>
          You can ask us for a copy of your data, or ask us to correct or delete it.{" "}
          <Link href="/contact">Contact us</Link> and we will reply within 30 days. Some
          data, such as past orders, may need to be kept for legal reasons.
        </p>
      </LegalSection>

      <LegalSection id="security" title="7. Security">
        <p>
          Data is sent over encrypted connections, and access to it is limited to the people
          and services that need it to run PrintMyCase.
        </p>
      </LegalSection>

      <LegalSection id="children" title="8. Children">
        <p>
          PrintMyCase is not intended for children under 18. Please ask a parent or guardian
          to place an order for you.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="9. Changes to this policy">
        <p>
          We will update this page if the way we handle data changes, and change the date
          above. See also our <Link href="/terms">Terms of Service</Link>.
        </p>
      </LegalSection>
    </InfoPage>
  );
}
