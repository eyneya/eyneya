import LegalDocument from '../components/LegalDocument';
import { BUSINESS } from '../lib/constants';

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      description="Placeholder Privacy Policy for the Eyneya Business Solutions website. The owner still needs to replace this outline with reviewed policy text."
      path="/privacy"
      subtitle="This is a placeholder outline. It does not describe how this website actually handles information."
      notice="Replace this page with a privacy policy that has been reviewed for this business before relying on it. The sections below are a generic structure only. They are not a statement of Eyneya Business Solutions' practices."
      sections={[
        {
          heading: 'Who this page is about',
          paragraphs: [
            `${BUSINESS.name} publishes the website at https://eyneya.com.`,
            '[Owner to review] Add the legal name, the contact details you want listed, and who is responsible for questions about this policy.',
          ],
        },
        {
          heading: 'Information someone may provide',
          paragraphs: [
            '[Owner to review] Describe information people submit through this website, such as contact forms, booking requests, or advisory applications. Say which fields are required and which are optional.',
            '[Owner to review] If you collect payment details, say so here, and say whether card numbers are handled by a payment processor rather than stored on this website.',
          ],
        },
        {
          heading: 'Information collected automatically',
          paragraphs: [
            '[Owner to review] Describe any information collected automatically, such as browser type, device, pages visited, or approximate location. If the site does not collect this, say that instead.',
          ],
        },
        {
          heading: 'How information may be used',
          paragraphs: [
            '[Owner to review] Describe the purposes information is used for, such as answering a message, scheduling an appointment, providing a requested service, or operating the website.',
          ],
        },
        {
          heading: 'Sharing',
          paragraphs: [
            '[Owner to review] Say whether information is sold. List any service providers that process information for the site, such as hosting, email, scheduling, or payment tools, and what they do with it.',
            '[Owner to review] Describe any other sharing, including when you are required to disclose information.',
          ],
        },
        {
          heading: 'Cookies and similar tools',
          paragraphs: [
            '[Owner to review] Describe any cookies, analytics, or similar tools the site uses, why they are used, and how a visitor can control them.',
          ],
        },
        {
          heading: 'How long information is kept',
          paragraphs: [
            '[Owner to review] Describe how long submitted information is kept, and how someone can ask about deletion.',
          ],
        },
        {
          heading: 'Choices and requests',
          paragraphs: [
            '[Owner to review] Describe the requests you will respond to, such as a request to access, correct, or delete information, and how to make a request. Mention any privacy rights that apply where you operate, after a reviewer confirms them.',
          ],
        },
        {
          heading: 'Children',
          paragraphs: [
            '[Owner to review] State whether this website is directed to children, and what you do if you learn you have collected information from a child.',
          ],
        },
        {
          heading: 'Changes to this page',
          paragraphs: [
            '[Owner to review] Describe how updates to this policy will be posted, and whether a date on this page will change when the text changes.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `Questions about this page can be sent to ${BUSINESS.email}, or through the contact page on this website.`,
            '[Owner to review] Add any other contact method you want people to use for privacy requests.',
          ],
        },
      ]}
    />
  );
}
