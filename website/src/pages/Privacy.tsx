import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';

export default function Privacy() {
  const a = useSite('about');
  return (
    <section className="section page-top">
      <div className="wrap prose narrow">
        <SectionHead label="Privacy" title="Privacy notice." />
        <h3>Who is responsible</h3>
        <p>
          This website is operated by {a.founderName ? `${a.founderName}, founder of T-RoL` : 'the founder of T-RoL'}.
          {' '}T-RoL currently operates as a brand ahead of company registration.
          {a.email && <> Contact: <span className="select">{a.email}</span>.</>}
        </p>
        <h3>What we collect</h3>
        <p>Only what you send through the contact form: your name, email address, organisation (optional) and message. This website uses no analytics, advertising or tracking cookies.</p>
        <h3>Why</h3>
        <p>To reply to your message and discuss a possible engagement, based on your consent and on steps taken at your request before a contract.</p>
        <h3>Who processes it</h3>
        <p>Form messages are delivered through Formspree, which forwards them by email. The site is hosted on Firebase Hosting; its content and images are served from Google Firebase. Fonts load from Google Fonts. These providers may process technical data such as IP addresses to deliver the service.</p>
        <h3>How long</h3>
        <p>Messages are kept for as long as needed to handle your enquiry and any resulting engagement, and deleted on request.</p>
        <h3>Your rights</h3>
        <p>You can ask to access, correct or delete your data, or withdraw consent, by replying to any message from us{a.email ? ' or writing to the address above' : ''}. You may also lodge a complaint with the Portuguese data protection authority (CNPD).</p>
      </div>
    </section>
  );
}
