import LegalDocument from '../components/LegalDocument';
import { BUSINESS } from '../lib/constants';

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Use"
      description="Placeholder Terms of Use for the Eyneya Business Solutions website. The owner still needs to replace this outline with reviewed terms."
      path="/terms"
      subtitle="This is a placeholder outline. It is not a finished agreement and does not set the terms of this website."
      notice="Replace this page with terms of use that have been reviewed for this business before treating them as the terms of the website. The sections below are a generic structure only. They do not create obligations for visitors or for Eyneya Business Solutions."
      sections={[
        {
          heading: 'Using this website',
          paragraphs: [
            `${BUSINESS.name} publishes the website at https://eyneya.com.`,
            '[Owner to review] Describe who may use the site and the basic rules for using it, including any age or location limits you intend to apply.',
          ],
        },
        {
          heading: 'Services described on the site',
          paragraphs: [
            'The website describes tax preparation, planning, advisory, and strategy services. A description on the website is not, by itself, an agreement to perform a service.',
            '[Owner to review] Describe how someone engages a service, including booking, applications, and how scope and fees are confirmed. Do not leave pricing or engagement rules only on this placeholder page.',
          ],
        },
        {
          heading: 'Appointments, applications, and messages',
          paragraphs: [
            '[Owner to review] Describe what happens after someone books a time, submits an application, or sends a message. Include any cancellation or rescheduling terms you actually offer.',
          ],
        },
        {
          heading: 'Accounts and restricted areas',
          paragraphs: [
            '[Owner to review] If parts of the site are limited to staff or clients, describe who may access them and how sign-in credentials should be kept.',
          ],
        },
        {
          heading: 'The site content',
          paragraphs: [
            '[Owner to review] State who owns the text, images, and other material on the site, and whether visitors may copy or reuse it.',
          ],
        },
        {
          heading: 'Acceptable use',
          paragraphs: [
            '[Owner to review] Describe uses of the site that are not allowed, such as attempting to disrupt the site or submit information you do not have the right to send.',
          ],
        },
        {
          heading: 'Disclaimers',
          paragraphs: [
            '[Owner to review] Add any disclaimer a reviewer confirms is appropriate, including the limits of information published on the website. Do not treat this placeholder as tax, legal, or financial advice language.',
          ],
        },
        {
          heading: 'Liability',
          paragraphs: [
            '[Owner to review] Add any limitation of liability a reviewer confirms is appropriate and enforceable for this business. This outline does not limit anyone\'s liability.',
          ],
        },
        {
          heading: 'Governing law',
          paragraphs: [
            '[Owner to review] If you want a governing law or venue, state it here after a reviewer confirms it. This outline does not choose a jurisdiction.',
          ],
        },
        {
          heading: 'Changes to this page',
          paragraphs: [
            '[Owner to review] Describe how updates to these terms will be posted.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `Questions about this page can be sent to ${BUSINESS.email}, or through the contact page on this website.`,
            '[Owner to review] Add any other contact method you want people to use for questions about these terms.',
          ],
        },
      ]}
    />
  );
}
