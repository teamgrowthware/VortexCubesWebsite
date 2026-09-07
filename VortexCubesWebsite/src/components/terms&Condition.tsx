import { motion } from 'framer-motion';

export const metadata = {
  title: "Terms and Conditions | VortexCubes",
  description:
    "Official Terms and Conditions for VortexCubes software engineering, web application development, and digital consulting services.",
  alternates: {
    canonical: "https://www.vortexcubes.com/terms-and-conditions",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  const sections = [
    {
      id: "section-1",
      title: "1. Introduction and Acceptance of Terms",
      type: "default",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm">
            Welcome to VortexCubes (accessible via{" "}
            <a href="https://www.vortexcubes.com" className="text-primary hover:underline transition-colors">
              www.vortexcubes.com
            </a>
            , hereinafter referred to as the "Website", "Company", "we", "our", or "us"). These Terms
            and Conditions ("Terms", "Agreement") govern your access to and use of our website, web
            and mobile application development services, custom digital solutions, APIs, and related
            consulting offerings (collectively, the "Services").
          </p>
          <div className="mt-3 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20 flex items-start gap-2">
            <span className="text-yellow-500 text-lg">⚠️</span>
            <p className="text-text-light text-sm">
              By browsing, accessing, requesting a quote, or engaging with our Services, you agree to
              be bound by these Terms and our <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
              If you do not agree to all provisions of this Agreement, you must discontinue your use
              of our Website and Services immediately.
            </p>
          </div>
        </>
      ),
    },
    {
      id: "section-2",
      title: "2. Eligibility and Account Responsibilities",
      type: "grid-3",
      items: [
        { icon: "👤", title: "Legal Capacity", desc: "You represent and warrant that you are at least 18 years of age and legally capable of entering into binding contracts under the Indian Contract Act, 1872." },
        { icon: "🏢", title: "Business Entities", desc: "If you accept these Terms on behalf of an enterprise, corporation, or partnership, you warrant that you possess full corporate authority to bind said entity." },
        { icon: "📝", title: "Information Accuracy", desc: "Any information submitted through contact forms, onboarding forms, or project briefing portals must be current, truthful, and accurate." },
      ],
    },
    {
      id: "section-3",
      title: "3. Scope of Services & Project Engagements",
      type: "default",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm mb-3">
            VortexCubes specializes in bespoke software engineering, mobile application development,
            full-stack web platforms, 3D interactive graphics, cloud architectures, and digital design
            consulting.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="bg-black/30 rounded-lg p-4 border border-white/5">
              <h4 className="text-white font-medium text-sm mb-1">📋 Statements of Work (SOW)</h4>
              <p className="text-text-light text-xs">
                Specific deliverables, milestone schedules, technical architectures, and financial
                agreements shall be governed by an independent Master Services Agreement (MSA) or
                Statement of Work executed between VortexCubes and the Client.
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-4 border border-white/5">
              <h4 className="text-white font-medium text-sm mb-1">⚖️ Precedence</h4>
              <p className="text-text-light text-xs">
                In the event of a direct conflict between these Website Terms and a signed commercial
                SOW, the terms of the signed SOW shall take precedence for that engagement.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "section-4",
      title: "4. Intellectual Property Rights",
      type: "grid-2",
      items: [
        { 
          icon: "🏛️", 
          title: "Company Property", 
          desc: "All original content, site architecture, proprietary source code, graphic designs, 3D assets, trademarks, logos, brand identities ('VortexCubes'), text, and UI layouts displayed on this Website are the exclusive property of VortexCubes and protected by copyright, trademark, and unfair competition laws." 
        },
        { 
          icon: "📦", 
          title: "Client Deliverables & IP", 
          desc: "Upon receipt of full and final milestone payments, the custom application code and bespoke assets developed exclusively for the Client shall be transferred to the Client pursuant to the applicable SOW. VortexCubes retains ownership over its pre-existing core libraries, boilerplates, reusable modular engines, and developer utility routines." 
        },
      ],
    },
    {
      id: "section-5",
      title: "5. Acceptable Use and Prohibited Conduct",
      type: "list",
      items: [
        "Attempting unauthorized access to our web servers, databases, backend APIs, or infrastructure.",
        "Deploying scrapers, crawlers, automated extraction scripts, or bot networks without prior written permission.",
        "Introducing malicious code, viruses, trojans, ransomware, or logic bombs into our systems.",
        "Using our contact mechanisms or project submission forms for spam, phishing, defamation, or unsolicited commercial promotion.",
        "Reverse engineering, decompiling, or attempting to derive the source code of proprietary components displayed on the Website.",
      ],
    },
    {
      id: "section-6",
      title: "6. Invoicing, Payments, and Taxes",
      type: "grid-4",
      items: [
        { icon: "📄", title: "Quotations", desc: "Written cost estimates or proposal documents issued by VortexCubes remain valid for 30 calendar days from issuance unless expressly specified otherwise." },
        { icon: "📊", title: "Milestone Payments", desc: "Development engagements operate under milestone-based invoicing. Deliverables are released for UAT or production deployment upon clearance of designated milestone payments." },
        { icon: "🏛️", title: "Applicable Taxes", desc: "Invoices are subject to statutory taxes, including Goods and Services Tax (GST) as mandated by the Government of India." },
        { icon: "⏰", title: "Late Payments", desc: "Overdue invoices may incur a late payment administrative fee of 1.5% per month or the highest rate permitted by law, whichever is lower." },
      ],
    },
    {
      id: "section-7",
      title: "7. Revisions, Acceptance, and Maintenance",
      type: "grid-2",
      items: [
        { 
          icon: "🧪", 
          title: "User Acceptance Testing (UAT)", 
          desc: "Clients are granted a defined UAT period (typically 7 to 14 business days, as stated in the project SOW) to test deliverables against agreed functional specifications. If no feedback or issue reports are submitted within this window, the deliverable is deemed accepted." 
        },
        { 
          icon: "🚀", 
          title: "Post-Launch Support", 
          desc: "Free maintenance and bug resolution windows are explicitly bound to the specific terms defined in the contract agreement. Ongoing support, server maintenance, and feature enhancements require an active Annual Maintenance Contract (AMC) or dedicated retainer." 
        },
      ],
    },
    {
      id: "section-8",
      title: "8. Confidentiality and Data Protection",
      type: "highlight",
      color: "primary",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          Both VortexCubes and the Client agree to treat all business plans, architectural blueprints,
          source repositories, customer records, and commercial negotiations as strictly Confidential
          Information. Neither party will disclose proprietary materials to third parties without
          prior written authorization, except where compelled by lawful legal process.
        </p>
      ),
    },
    {
      id: "section-9",
      title: "9. Disclaimers and Warranties",
      type: "highlight",
      color: "yellow",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          This Website and its contents are provided on an "AS IS" and "AS AVAILABLE" basis without
          express or implied warranties of any kind. While VortexCubes strives for continuous uptime,
          high security, and error-free code, we do not warrant that the website or third-party cloud
          hosting providers will remain uninterrupted, bug-free, or resilient against catastrophic
          zero-day vulnerabilities beyond industry standard controls.
        </p>
      ),
    },
    {
      id: "section-10",
      title: "10. Limitation of Liability",
      type: "highlight",
      color: "red",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          To the maximum extent permitted by applicable Indian jurisprudence, VortexCubes, its
          directors, officers, employees, and associates shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, including loss of profits, data
          corruption, business disruption, or goodwill arising from or related to your use of this
          Website or Services. In any event, our aggregate liability shall not exceed the total fees
          paid by you to VortexCubes for the specific project or service under dispute during the
          preceding three (3) months.
        </p>
      ),
    },
    {
      id: "section-11",
      title: "11. Indemnification",
      type: "default",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          You agree to indemnify, defend, and hold harmless VortexCubes, its directors, developers,
          and affiliates against any third-party claims, liabilities, losses, damages, legal costs,
          or expenses arising from your breach of these Terms, infringement of intellectual property,
          or provision of illicit assets for development.
        </p>
      ),
    },
    {
      id: "section-12",
      title: "12. Termination",
      type: "default",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          We reserve the right to suspend or terminate access to our Website, portals, or client
          staging environments without prior notice if you breach these Terms, commit fraud, or
          engage in unlawful or abusive conduct against our engineering staff.
        </p>
      ),
    },
    {
      id: "section-13",
      title: "13. Governing Law and Dispute Resolution",
      type: "default",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm mb-3">
            These Terms and all commercial relations shall be governed by and construed in accordance
            with the laws of the Republic of India. In the event of any dispute, difference, or claim
            arising out of this Agreement:
          </p>
          <ol className="space-y-2 text-text-light text-sm">
            {[
              "The parties shall first attempt to resolve the matter cordially through good-faith executive negotiations.",
              "If unresolved within thirty (30) days, the dispute shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996.",
              "The seat of arbitration shall be Indore, Madhya Pradesh, India.",
              "Subject to arbitration, the courts situated in Indore, Madhya Pradesh shall have exclusive territorial jurisdiction.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-primary font-bold text-sm">{String(i + 1)}.</span>
                <span className="text-text-light text-sm">{item}</span>
              </li>
            ))}
          </ol>
        </>
      ),
    },
    {
      id: "section-14",
      title: "14. Contact and Grievance Officer",
      type: "contact",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm mb-4">
            Pursuant to the Information Technology Act, 2000 and rules made thereunder, any legal
            notices, queries, or complaints regarding these Terms should be addressed to:
          </p>
          <div className="bg-black/30 rounded-lg overflow-hidden border border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-text-light text-xs">Legal Entity</span>
                  <p className="text-white font-medium text-sm">VortexCubes</p>
                </div>
                <div>
                  <span className="text-text-light text-xs">Official Website</span>
                  <p className="text-white font-medium text-sm">
                    <a href="https://www.vortexcubes.com" className="text-primary hover:underline">https://www.vortexcubes.com</a>
                  </p>
                </div>
                <div>
                  <span className="text-text-light text-xs">Location / City</span>
                  <p className="text-white font-medium text-sm">Indore, Madhya Pradesh, India</p>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-text-light text-xs">Legal Inquiries Email</span>
                  <p className="text-white font-medium text-sm">
                    <a href="mailto:legal@vortexcubes.com" className="text-primary hover:underline">legal@vortexcubes.com</a>
                  </p>
                  <p className="text-white font-medium text-sm">
                    <a href="mailto:contact@vortexcubes.com" className="text-primary hover:underline">contact@vortexcubes.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-dark pt-28 pb-16">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Legal Agreement</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Terms & Conditions</h1>
          <p className="text-text-light text-sm">Last Updated: September 03, 2026</p>
        </motion.div>

        {/* Content */}
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {/* Default Block */}
              {section.type === "default" && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  {section.content}
                </div>
              )}

              {/* Grid 2 Block */}
              {section.type === "grid-2" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <div className="grid gap-3 md:grid-cols-2">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5">
                        <div className="text-2xl mb-1">{item.icon}</div>
                        <h4 className="text-white font-medium text-sm">{item.title}</h4>
                        <p className="text-text-light text-xs mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grid 3 Block */}
              {section.type === "grid-3" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <div className="grid gap-3 md:grid-cols-3">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5 text-center">
                        <div className="text-3xl mb-1">{item.icon}</div>
                        <h4 className="text-white font-medium text-sm">{item.title}</h4>
                        <p className="text-text-light text-xs mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grid 4 Block */}
              {section.type === "grid-4" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <div className="grid gap-3 md:grid-cols-2">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5 flex items-start gap-3">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <h4 className="text-white font-medium text-sm">{item.title}</h4>
                          <p className="text-text-light text-xs">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* List Block - Fixed with proper typing */}
              {section.type === "list" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <ul className="space-y-2 text-text-light text-sm">
                    {(section.items as string[]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red-400 text-sm mt-0.5">✕</span>
                        <span className="text-text-light text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Highlight Block */}
              {section.type === "highlight" && (
                <div className={`rounded-xl p-6 border ${
                  section.color === "yellow" 
                    ? "bg-yellow-500/5 border-yellow-500/20" 
                    : section.color === "red"
                    ? "bg-red-500/5 border-red-500/20"
                    : "bg-primary/5 border-primary/20"
                }`}>
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  {section.content}
                </div>
              )}

              {/* Contact Block */}
              {section.type === "contact" && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  {section.content}
                </div>
              )}
            </motion.section>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-text-light/30 text-xs">
            © {new Date().getFullYear()} VortexCubes. All rights reserved.
          </p>
        </motion.div>
      </div>
    </main>
  );
}