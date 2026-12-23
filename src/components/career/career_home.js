import Footer from "../Footer";
import TalentPoolForm from "./TalentPoolForm";
import PageHero from "../ui-brand/PageHero";
import Faq from "../home/Faq";

// Careers: honest about having no openings. Perks, culture claims and staff quotes were removed
// pending owner confirmation (planning/06, section 3).
const faqs = [
  { q: "How do I apply?", a: "If roles are posted, use the 'Apply' button on the job. When there are no roles, join the Talent Pool." },
  { q: "Do you hire remotely?", a: "Yes — we’re remote-first. Some roles may require overlap with IST timezones." },
  { q: "What’s the hiring process?", a: "Screen → Take-home/Pairing → Final interviews → Offer." },
  { q: "Do you sponsor visas?", a: "We evaluate case-by-case for senior hires." },
];

export default function CareerHome() {
  return (
    <div className="j-night">
      <PageHero
        eyebrow="Careers"
        title="Careers at Jenisys"
        lead="Right now we don’t have active openings, but we’re always excited to meet talented people. Join our talent pool and be the first to hear about new roles."
      />

      <section className="j-paper j-section" aria-labelledby="talent-title">
        <div className="j-wrap grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="j-chapter mb-5"><b>01</b> Open roles</p>
            <h2 id="talent-title" className="j-h2">No current openings</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
              We’re not hiring at the moment, but we’re growing. Share your details and resume and we’ll reach out when a suitable role appears.
            </p>
          </div>
          <div id="talent-pool" className="j-panel j-light-edge min-w-0 scroll-mt-28 p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
            <h3 className="j-h3 mb-1">Join the Jenisys Talent Pool</h3>
            <p className="mb-6 text-[15px] text-ink-muted">Share your resume and we’ll reach out when we have a fit.</p>
            <TalentPoolForm />
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Frequently asked" id="career-faq" n="" schema={false} />
      <Footer />
    </div>
  );
}
