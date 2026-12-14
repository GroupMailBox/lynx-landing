import type { Metadata } from 'next';
import Link from 'next/link';
import Article from '@/components/blog/Article';
import { FAQPageSchema } from '@/components/seo/JsonLd';
import { CHROME_STORE_URL } from '@/lib/constants';

const TITLE = 'Facebook Group Email and GDPR: A Plain-English Guide for Admins';
const DESCRIPTION =
  'What GDPR and UK/EU email rules mean if you collect email addresses through Facebook group membership questions: consent, records, unsubscribes and a simple checklist. Not legal advice.';

export const metadata: Metadata = {
  alternates: { canonical: '/blog/facebook-group-email-gdpr-guide/' },
  title: { absolute: 'Facebook Group Email and GDPR: Admin Guide' },
  description:
    'How GDPR and UK/EU email rules apply when you collect emails in Facebook group membership questions: consent, records, unsubscribes. Not legal advice.',
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: '/blog/facebook-group-email-gdpr-guide/',
    images: ['/og/facebook-group-email-gdpr-guide.png'],
  },
};

const FAQ = [
  {
    question: 'Does GDPR apply to my Facebook group?',
    answer:
      'GDPR can apply when you handle personal data of people in the EU or UK, wherever you are based. Collecting email addresses from members and emailing them is handling personal data. Purely personal or household activity is treated differently, but a group you use to promote a business or build a list usually is not.',
  },
  {
    question: 'Is joining my group the same as agreeing to marketing emails?',
    answer:
      'No. Joining a group means agreeing to its rules. Consent to marketing email should be a separate, clear choice, for example an optional membership question that says what people will receive and that they can unsubscribe.',
  },
  {
    question: 'Do I need double opt-in?',
    answer:
      'GDPR does not name double opt-in as a requirement. What matters is that you can show who agreed, when, and to what. A membership answer saved with a date is a record; a confirmation email is an extra safeguard some admins choose.',
  },
  {
    question: 'Can I email someone who left the email question blank?',
    answer:
      'Not for marketing. If someone did not give you an address and permission, do not add them to a list. Invite them to opt in with a post in the group instead.',
  },
  {
    question: 'How long should I keep email addresses?',
    answer:
      'Keep them only as long as you need them for the purpose you gave. Delete people who unsubscribe from your sending list, keeping just enough (such as the address itself) to make sure you never email them again, and review old data regularly.',
  },
];

export default function GdprArticle() {
  return (
    <Article
      slug="facebook-group-email-gdpr-guide"
      title={TITLE}
      description={DESCRIPTION}
      category="Guide"
      published="2026-12-14"
      readMinutes={7}
    >
      <FAQPageSchema items={FAQ} />

      <div className="callout">
        <strong>This is general information, not legal advice.</strong> Privacy and email laws vary by country and change
        over time. If you run a business that emails people in the EU or UK, check with a qualified adviser or your data
        protection authority.
      </div>

      <p>
        If you ask people for their email address when they join your Facebook group, GDPR is worth ten minutes of your
        time. The good news: the habits that keep you compliant are the same ones that make your emails work. People who
        chose to hear from you open, reply and stay subscribed.
      </p>
      <p>
        This guide covers the basics for group admins who collect emails through membership questions. For the wider
        picture, including US and Canadian rules, see our{' '}
        <Link href="/blog/facebook-group-email-consent/">consent-first guide</Link>.
      </p>

      <h2>Short answer: ask clearly, keep a record, make leaving easy</h2>
      <ol>
        <li><strong>Ask for permission</strong> in a membership question that says what people will get.</li>
        <li><strong>Only email people who said yes.</strong> No answer means no email.</li>
        <li><strong>Keep a dated record</strong> of each answer.</li>
        <li><strong>Put an unsubscribe link in every email</strong> and honour it straight away.</li>
        <li><strong>Collect only what you need</strong>, and say how you will use it.</li>
      </ol>

      <h2>Why GDPR matters to a Facebook group admin</h2>
      <p>
        An email address is personal data. When you collect addresses and use them to send marketing, you decide why and
        how the data is used, which makes you the &ldquo;controller&rdquo; under GDPR. The law applies to the personal
        data of people in the EU, and in the UK a near-identical regime (UK GDPR plus the Privacy and Electronic
        Communications Regulations, or PECR) applies. It does not matter that the group lives on Facebook or that you work
        alone from your kitchen table.
      </p>
      <p>
        Two layers are worth knowing. GDPR covers how you collect, store and use personal data. Separate e-privacy rules,
        PECR in the UK, cover sending marketing email itself. In general, marketing email to individuals needs their
        consent, with a narrow exception for existing customers who bought something from you and were offered an opt-out.
        A group member who has not bought anything is not covered by that exception.
      </p>

      <h2>What counts as valid consent</h2>
      <p>
        GDPR describes consent as freely given, specific, informed and unambiguous, shown by a clear action. In practice:
      </p>
      <table>
        <thead>
          <tr>
            <th>Requirement</th>
            <th>What it looks like in a membership question</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Freely given</td>
            <td>The email question is optional. Approval to join does not depend on it.</td>
          </tr>
          <tr>
            <td>Specific</td>
            <td>It names what you will send: &ldquo;our weekly roundup&rdquo;, not &ldquo;updates and offers from partners&rdquo;.</td>
          </tr>
          <tr>
            <td>Informed</td>
            <td>It says who is sending and that people can unsubscribe at any time.</td>
          </tr>
          <tr>
            <td>Clear action</td>
            <td>The person types their address in response to that question. A pre-filled or implied answer is not enough.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Example wording: &ldquo;Want our free starter guide and a short weekly email from [Your Name]? Add your email below
        (optional). You can unsubscribe any time.&rdquo; More ideas are in our{' '}
        <Link href="/blog/facebook-group-membership-questions/">membership question examples</Link>, or use the free{' '}
        <Link href="/tools/membership-question-generator/">question generator</Link>.
      </p>

      <h2>What to avoid</h2>
      <ul>
        <li><strong>Making the email required.</strong> Declining people who leave it blank makes consent look forced.</li>
        <li><strong>Bundling consents.</strong> Do not combine &ldquo;I accept the rules&rdquo; and &ldquo;email me&rdquo; in one question.</li>
        <li><strong>Emailing everyone who joined.</strong> Joining is not consent to marketing.</li>
        <li><strong>Buying or scraping lists.</strong> Addresses nobody gave you for this purpose are a liability, not an audience.</li>
        <li><strong>Sharing the list.</strong> Tell people up front if anyone else will receive their data.</li>
      </ul>

      <h2>Keep a simple record of consent</h2>
      <p>
        GDPR expects you to be able to show that someone agreed. For a small group you do not need special software. You do
        need to save, for each person, the email they gave, the question text they answered, and the date. A Google Sheet
        with one row per request, a column per answer and a date column does the job. Read how to set that up in{' '}
        <Link href="/blog/google-sheets-crm-for-facebook-groups/">using Google Sheets as a simple CRM</Link>.
      </p>
      <p>
        It also helps to keep a copy of your membership question wording and the date you changed it. If you edit the
        question later, earlier consents were given to the older text.
      </p>

      <h2>Unsubscribes and people&rsquo;s other rights</h2>
      <p>
        Withdrawing consent should be as easy as giving it. Every marketing email needs a working unsubscribe link, and a
        request to stop should be honoured quickly and permanently. Under GDPR, people can also ask what data you hold on
        them, ask you to correct it, or ask you to delete it. If someone messages your group page or replies to an email
        with one of these requests, reply promptly, and keep a note of what you did.
      </p>

      <h2>A practical checklist</h2>
      <ul>
        <li>The email question is optional, specific and mentions unsubscribing.</li>
        <li>Only people who answered it are on your sending list.</li>
        <li>You store the answer, wording and date.</li>
        <li>Each email says who it is from and why they are getting it, and includes a one-click unsubscribe.</li>
        <li>Unsubscribed addresses are never emailed again.</li>
        <li>You have a short privacy notice you can link to, saying what you collect and why.</li>
        <li>You delete data you no longer need.</li>
      </ul>

      <h2>How GroupMailBox helps</h2>
      <p>
        GroupMailBox is a Chrome extension that captures each member request and the answers you review, saves them to
        your Google Sheet, and sends follow-up emails that stop when someone replies. Each email includes an unsubscribe
        link, and people who unsubscribe are not emailed again. You choose what to ask, and the sheet keeps the answers
        with the request, which makes a consent record easy to keep. Follow-ups are built in, so you do not need a
        separate autoresponder. There is a Free plan; see <Link href="/pricing/">pricing</Link> or{' '}
        <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer">add it from the Chrome Web Store</a>. The
        tool supports good practice, but you remain responsible for what you ask and send.
      </p>
      <p>
        Next: <Link href="/blog/email-facebook-group-members/">how to email your group members without spamming them</Link>.
      </p>

      <h2>Official sources</h2>
      <ul>
        <li>
          <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/" rel="noopener">
            UK ICO: direct marketing and PECR
          </a>
        </li>
        <li>
          <a href="https://commission.europa.eu/law/law-topic/data-protection_en" rel="noopener">
            European Commission: data protection
          </a>
        </li>
        <li>
          <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener">GDPR full text (EUR-Lex)</a>
        </li>
      </ul>

      <h2>FAQ</h2>
      {FAQ.map((f) => (
        <section key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </section>
      ))}
    </Article>
  );
}
