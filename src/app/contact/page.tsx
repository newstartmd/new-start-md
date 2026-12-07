import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import ContactForm from "./ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about New Start MD services, products, a visit, or the partner program? Contact the team for general information and guidance for adults 18+.",
};

export default function ContactPage() {
  return (
    <section className="glow">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Talk to us.</h1>
            <p className="mt-5 max-w-md text-slate-500">
              Product questions, help with your visit, or interested in the partner
              program — we read everything.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-slate-500">Call us</dt>
                <dd>
                  <a href={`tel:${SITE.phoneTel}`} className="text-slate-500 hover:text-royal-600">
                    {SITE.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">General</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="text-slate-500 hover:text-royal-600">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Partners</dt>
                <dd>
                  <a href={`mailto:${SITE.partnerEmail}`} className="text-slate-500 hover:text-royal-600">
                    {SITE.partnerEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-xl2 border border-line-200 bg-white/60 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
