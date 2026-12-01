import { SITE } from './site';

const op = `${SITE.operator} (operator of ${SITE.brand})`;
const mail = SITE.email ? ` at ${SITE.email}` : ' through the Contact page';

// Each page: title, intro, then sections for Indian and non-Indian users.
// A section is [heading, [paragraphs]]. Paragraphs may contain simple HTML links.
export const LEGAL = {
  affiliate: {
    title: 'Affiliate Disclosure & Terms',
    intro: `${SITE.name} is operated by ${op}. This page explains how the site is funded and how third-party promotion works.`,
    india: [
      ['1. Affiliate model', ['The platform operates on an affiliate basis. Some content and links are promoted by third-party publishers, and we may earn a commission or advertising revenue when you visit or use those links, at no extra cost to you.']],
      ['2. Advertising', ['Pages may show advertisements served by Google AdSense and other ad partners. Ads are always labelled “Advertisement”. We do not control which ads appear and do not endorse the advertisers.']],
      ['3. Not a lender', [`${SITE.name} is not a bank, lender or loan agent. We do not approve, arrange or guarantee loans. Loan matches, EMI figures and approval chances are estimates for comparison only.`]],
      ['4. Limited oversight of third parties', ['We cannot fully control how third-party platforms distribute or present our content, so we cannot guarantee their conduct.']],
      ['5. Prohibited conduct', ['Misuse, fraud, spam, invalid traffic and click manipulation are strictly prohibited. Anyone engaging in them may be permanently blocked.']],
      ['6. No liability for third parties', ['We are not responsible for policy violations caused by outside parties or external distribution methods.']],
      ['7. Enforcement', ['We may block or remove access for violations of these terms without prior notice.']],
      ['8. Reporting', [`If you notice misuse of our content or links, please contact us${mail} so we can act quickly.`]],
    ],
    intl: [
      ['1. Affiliate model', ['Some content and links on this site are promoted by third-party publishers. We may earn a commission or advertising revenue when you visit or use those links, at no extra cost to you. Where the law of your country requires it (for example, the US FTC Endorsement Guides or UK and EU consumer law), this page is our disclosure of those relationships.']],
      ['2. Advertising', ['Pages may show advertisements served by Google AdSense and other ad partners. Ads are always labelled “Advertisement”. We do not control which ads appear and do not endorse the advertisers.']],
      ['3. Not a lender', [`${SITE.name} is not a bank, lender, broker or credit intermediary in any country. We do not approve, arrange or guarantee loans. Bank listings are general information and are not offers of credit.`]],
      ['4. Third parties', ['We cannot fully control how third-party platforms distribute or present our content and are not responsible for their conduct or for policy violations they cause.']],
      ['5. Prohibited conduct and enforcement', ['Misuse, fraud, spam, invalid traffic and click manipulation are prohibited. We may block access for violations without prior notice.']],
      ['6. Reporting', [`Report misuse to us${mail}.`]],
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    intro: `These terms form a binding agreement between you and ${op}. By using ${SITE.name} you accept them. If you do not agree, please do not use the site.`,
    india: [
      ['1. Use of the service', ['These terms apply as soon as you use the site. You may not copy, modify, translate, reverse-engineer or create derivative versions of the platform. All intellectual property belongs to ' + SITE.operator + ' or its licensors.']],
      ['2. Eligibility', ['You must be able to form a binding contract under the Indian Contract Act, 1872. Minors and persons disqualified by law should use the site only under the supervision of a parent or guardian. Do not use tools that mask your location to misuse the site or bypass its controls.']],
      ['3. Information only — not financial advice', [`${SITE.name} provides general information, estimates and calculators. It is not a lender, loan agent or registered financial adviser, and nothing on the site is a loan offer, approval or recommendation. Interest rates, fees and eligibility are set by banks and change often; always confirm details with the bank before you apply.`]],
      ['4. Calculators, loan match and quiz', ['Calculators and the loan match use example rates and the figures you enter, and their results are estimates. The quiz is free and for learning only: it has no entry fee, no real-money prizes and no coins or rewards.']],
      ['5. Service changes', ['Features may change, pause or end without notice. You are responsible for your own internet connection and device.']],
      ['6. User conduct', ['You must not use bots or automated tools, generate artificial traffic or ad clicks, interfere with the site, or scrape data. Violations may lead to blocking or legal action. We are not responsible for fraud, spam or link misuse by third-party apps or sites that use our links; their owners are solely responsible for their own compliance.']],
      ['7. Third-party links and ads', ['The site links to bank websites and shows third-party advertisements. We do not control and are not responsible for their content, products or practices.']],
      ['8. Updates and termination', ['We may update or discontinue the site at any time. Continued use after changes means you accept them. We may assign our rights and obligations; you may not assign yours.']],
      ['9. Limitation of liability', ['The site is provided “as is” and “as available”, without warranties of any kind. To the extent permitted by law, we are not liable for indirect, incidental, special or consequential damages, or for any decision you make based on the information here.']],
      ['10. Governing law', [`These terms are governed by the laws of India. Courts in ${SITE.jurisdiction} have exclusive jurisdiction.`]],
      ['11. Contact', [`Questions about these terms can be sent to ${SITE.operator}${mail}.`]],
    ],
    intl: [
      ['1. Use of the service', ['These terms apply as soon as you use the site. You may not copy, modify, reverse-engineer or create derivative versions of the platform. All intellectual property belongs to ' + SITE.operator + ' or its licensors.']],
      ['2. Eligibility', ['You must be at least the age of majority where you live, or use the site with permission of a parent or guardian. You are responsible for following the laws of your country when using the site.']],
      ['3. Information only — not financial advice', [`${SITE.name} is not a bank, lender, broker or licensed financial adviser in any country, and nothing on the site is an offer of credit, an approval or a personal recommendation. Bank details are general information; always confirm current products, rates and eligibility on the bank’s official website.`]],
      ['4. Calculators, loan match and quiz', ['Results are estimates based on example rates and the figures you enter. The quiz is free and has no prizes or rewards.']],
      ['5. User conduct', ['You must not use bots, generate artificial traffic or ad clicks, interfere with the site, or scrape data. We may block access for violations.']],
      ['6. Third-party links and ads', ['We are not responsible for the content or practices of bank websites, advertisers or other third parties linked from the site.']],
      ['7. Limitation of liability', ['The site is provided “as is”. To the extent permitted by the law that applies to you, we are not liable for indirect or consequential losses. Nothing in these terms limits rights you have under mandatory consumer protection law in your country (for example, in the EU or UK).']],
      ['8. Changes', ['We may update these terms or the site at any time. Continued use means you accept the updated terms.']],
      ['9. Governing law', [`These terms are governed by the laws of India, with courts in ${SITE.jurisdiction} having jurisdiction, except where the law of your country of residence gives you the right to bring a claim locally or requires its own law to apply.`]],
      ['10. Contact', [`Contact ${SITE.operator}${mail}.`]],
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    intro: `This policy explains what information ${SITE.name}, operated by ${op}, collects and how it is used. It may change as the site changes, so please check it from time to time.`,
    common: [
      ['What we collect', [
        'You do not need an account and we do not ask for your name, phone number, ID or financial documents.',
        'Your answers in the calculators, the loan match and the quiz are processed in your own browser. Your recent articles, last loan-match answers and best quiz score are saved in your browser’s local storage so the site can remember them. They are not sent to us, and you can clear them at any time by clearing your browser data.',
        'Like most websites, our hosting provider and ad partners automatically receive technical data such as IP address, browser and device type, pages visited, referring URL and time of visit. This is used to deliver the site, measure traffic, prevent fraud and invalid traffic, and show ads.',
      ]],
      ['Cookies and advertising', [
        'Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites.',
        'Google’s use of advertising cookies enables it and its partners to serve ads to our users based on their visits to our site and/or other sites on the Internet.',
        'You may opt out of personalised advertising by visiting <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>. You can also opt out of some third-party vendors’ use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>.',
        'Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>.',
        'Other ad networks that serve ads on this site may also use cookies. Where we work with them, they are listed here with links to their privacy policies.',
      ]],
      ['Analytics', ['If we use analytics tools such as Google Analytics, they collect usage data (pages visited, device, approximate location) through cookies to help us understand and improve the site.']],
      ['Sharing', ['We do not sell or rent personal information. Technical data is shared only with service providers that run the site (hosting, analytics, advertising), with authorities when the law requires, or to protect the site and its users.']],
      ['Children', ['The site is not directed at children under 13 (or the minimum age in your country), and we do not knowingly collect their personal information.']],
      ['Security and retention', ['We use reasonable safeguards. Server logs are kept only as long as needed for security, fraud prevention and legal obligations.']],
    ],
    india: [
      ['Your rights under Indian law', [
        'If you are in India, the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 apply. Subject to the law, you may ask to access a summary of your personal data, correct or erase it, withdraw consent, and nominate another person to exercise your rights.',
        `To exercise these rights or raise a grievance, contact our Grievance Officer${mail}. We aim to respond within 30 days.`,
      ]],
      ['Storage and transfers', ['Data handled by our service providers may be stored on servers in India or abroad, with contractual safeguards where required.']],
      ['Contact', [`${SITE.operator} (${SITE.brand})${mail}.`]],
    ],
    intl: [
      ['EEA, UK and Switzerland (GDPR)', [
        'If you are in the European Economic Area, the UK or Switzerland, we ask for your consent through a consent banner before personalised ads or non-essential cookies are used. You can change your choice at any time from the banner’s settings link. Without consent, Google may show non-personalised or limited ads.',
        'Our legal bases are your consent (for advertising and analytics cookies) and our legitimate interest in running and securing the site (for essential technical data). You have the right to access, correct, erase, restrict or object to processing, to data portability, to withdraw consent and to complain to your local data protection authority.',
        'Learn about choices for ads in Europe at <a href="https://www.youronlinechoices.eu/" rel="noopener">youronlinechoices.eu</a>.',
      ]],
      ['United States (CCPA/CPRA and other state laws)', [
        'We do not sell personal information for money. Advertising cookies may count as “sharing” for cross-context behavioural advertising under some state laws. You can opt out using Google Ads Settings, the aboutads.info choices page, or your browser’s Global Privacy Control signal where supported. You also have the right to know, delete and correct personal information, and we will not discriminate against you for using these rights.',
      ]],
      ['Other countries', ['Where your local law gives you privacy rights, contact us and we will respond as that law requires. Data may be processed in India and other countries where our providers operate.']],
      ['Contact', [`${SITE.operator} (${SITE.brand})${mail}.`]],
    ],
  },
};
