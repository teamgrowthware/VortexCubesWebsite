import { motion } from 'framer-motion';

export const metadata = {
  title: "Privacy Policy | VortexCubes",
  description:
    "Learn how VortexCubes collects, secures, and handles user data in compliance with DPDPA, IT Act, and global standards.",
  alternates: {
    canonical: "https://www.vortexcubes.com/privacy-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  const sections = [
    {
      id: "introduction",
      title: "1. Introduction and Scope",
      type: "default",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm">
            At VortexCubes ("Company", "we", "our", or "us"), accessible via{" "}
            <a href="https://www.vortexcubes.com" className="text-primary hover:underline transition-colors">
              www.vortexcubes.com
            </a>{" "}
            (the "Website"), we are deeply committed to safeguarding the privacy and digital
            personal data of our website visitors, clients, partners, and users ("you" or "User").
          </p>
          <p className="text-text-light leading-relaxed text-sm mt-3">
            This Privacy Policy delineates how we collect, handle, process, store, and protect your
            personal information in strict compliance with the Digital Personal Data Protection Act,
            2023 (DPDPA), the Information Technology Act, 2000 (including Reasonable Security Practices
            and Procedures and Sensitive Personal Data or Information Rules, 2011), and globally
            acknowledged privacy standards like the EU General Data Protection Regulation (GDPR) where
            applicable.
          </p>
        </>
      ),
    },
    {
      id: "information-collect",
      title: "2. Information We Collect",
      type: "grid-2",
      items: [
        {
          icon: "📋",
          title: "Directly Provided Information",
          list: [
            "<strong className='text-white'>Contact Details:</strong> Full name, professional email address, telephone/WhatsApp number, company/organization name, and geographical designation.",
            "<strong className='text-white'>Project Specifications:</strong> Technical project briefs, feature requirements, scope descriptions, budget parameters, and attachments submitted through inquiry forms or direct correspondence.",
            "<strong className='text-white'>Billing & Invoicing Data:</strong> Registered legal entity name, GSTIN (Goods and Services Tax Identification Number), billing address, and transaction confirmation identifiers (we do not directly store complete credit card or debit card numbers on our servers; payments are processed via PCI-DSS compliant gateways).",
          ],
        },
        {
          icon: "📊",
          title: "Automatically Collected Technical Data",
          list: [
            "<strong className='text-white'>Network & Device Data:</strong> Internet Protocol (IP) address, browser version, operating system, device screen resolution, preferred language settings, and referring URLs.",
            "<strong className='text-white'>Analytical Usage:</strong> Heatmaps, session interactions, page dwell times, navigation pathways, and technical crash telemetry used exclusively to optimize user experience and site performance.",
          ],
        },
      ],
    },
    {
      id: "legal-grounds",
      title: "3. Purpose and Legal Grounds for Processing",
      type: "grid-2",
      items: [
        { icon: "⚡", title: "Deliver Services & Contracts", desc: "Prepare technical proposals, execute Statements of Work (SOW), develop digital platforms, deploy cloud infrastructures, and offer customer support." },
        { icon: "🛡️", title: "Legitimate Business Interests", desc: "Protect our technical infrastructure from cyber attacks, bot threats, denial-of-service attempts, and illegal exploitation." },
        { icon: "💬", title: "Direct Communication", desc: "Respond to your project inquiries, deliver milestone status reports, send transaction invoices, and provide critical technical notices." },
        { icon: "📋", title: "Statutory Compliance", desc: "Comply with financial accounting laws, tax filing requirements, and court-issued directives within India." },
      ],
    },
    {
      id: "cookies",
      title: "4. Cookies, Web Beacons, and Tracking Technologies",
      type: "list",
      items: [
        { icon: "🔒", title: "Strictly Necessary Cookies", desc: "Essential for site routing, CSRF security tokens, and responsive rendering. These cannot be switched off in our systems." },
        { icon: "📊", title: "Performance & Analytics Cookies", desc: "Anonymous statistical cookies (e.g., Google Analytics 4) that allow us to evaluate visitor counts and traffic sources to optimize digital performance." },
        { icon: "⚙️", title: "User Preference & Control", desc: "You have the absolute right to accept or decline non-essential cookies using our interactive Cookie Preference Center or through your web browser configuration." },
      ],
    },
    {
      id: "third-party",
      title: "5. Third-Party Disclosures & Cloud Processors",
      type: "grid-3",
      items: [
        { icon: "☁️", title: "Cloud & Hosting Infrastructure", desc: "Secure cloud platform providers (e.g., AWS, DigitalOcean, Vercel) for application hosting, database encryption, and staging deployments." },
        { icon: "📧", title: "Transactional Email & CRM", desc: "Trusted enterprise communication services used to automate inquiry handling and delivery of deliverables." },
        { icon: "⚖️", title: "Legal Mandates", desc: "Where disclosure is strictly required by statutory bodies, law enforcement agencies, or binding court decrees within the Republic of India." },
      ],
    },
    {
      id: "data-security",
      title: "6. Data Security and Safeguards",
      type: "grid-4",
      items: [
        { icon: "🔐", label: "TLS 1.3 / HTTPS", desc: "End-to-end data encryption in transit" },
        { icon: "🔑", label: "AES-256", desc: "Bit encryption for sensitive database backups and stored credentials" },
        { icon: "👥", label: "RBAC & MFA", desc: "Role-Based Access Control and Multi-Factor Authentication across all servers" },
        { icon: "🔄", label: "Regular Audits", desc: "Regular vulnerability evaluations and server patch cycles" },
      ],
    },
    {
      id: "data-retention",
      title: "7. Data Retention Period",
      type: "highlight",
      color: "primary",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          We retain your personal information only as long as necessary to fulfill the operational
          purposes outlined in this policy or as required to meet statutory financial, legal, and
          auditing obligations under Indian tax codes (typically 7 to 8 years for transactional
          records). Unsolicited inquiry briefs that do not materialize into projects are routinely
          purged or anonymized within 12 months.
        </p>
      ),
    },
    {
      id: "legal-rights",
      title: "8. Your Legal Data Rights",
      type: "grid-2",
      items: [
        { icon: "📄", title: "Right to Access & Summary", desc: "You may request a summary of the personal data we process about you and the processing activities undertaken." },
        { icon: "✏️", title: "Right to Correction & Erasure", desc: "You may request the modification of inaccurate data or the deletion/erasure of your personal data when it is no longer required for legitimate business purposes." },
        { icon: "⚖️", title: "Right of Grievance Redressal", desc: "You have the right to accessible and expeditious redressal of any grievances concerning your personal data." },
        { icon: "👤", title: "Right to Nominate", desc: "You may nominate an individual to exercise your data rights in the event of incapacity or death." },
      ],
    },
    {
      id: "children-privacy",
      title: "9. Children's Privacy",
      type: "highlight",
      color: "yellow",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          Our website, solutions, and enterprise engineering services are directed strictly at
          individuals aged 18 years and older. We do not knowingly solicit or collect personal
          information from minors. If you believe a minor has submitted personal data through our
          site, please contact us immediately, and we will purge the record.
        </p>
      ),
    },
    {
      id: "changes",
      title: "10. Changes to this Privacy Policy",
      type: "default",
      content: (
        <p className="text-text-light leading-relaxed text-sm">
          We may periodically update this Privacy Policy to reflect technological upgrades, shifts in
          our services, or regulatory amendments. Any revisions will be published on this page with
          an updated "Last Updated" timestamp. We encourage you to review this policy periodically.
        </p>
      ),
    },
    {
      id: "grievance",
      title: "11. Grievance Redressal and Privacy Officer",
      type: "contact",
      content: (
        <>
          <p className="text-text-light leading-relaxed text-sm mb-4">
            Pursuant to the Information Technology Act, 2000 and the Digital Personal Data Protection
            Act, 2023, the details of our designated Data Protection & Grievance Contact are provided below:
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
                  <span className="text-text-light text-xs">Privacy & Grievance Email</span>
                  <p className="text-white font-medium text-sm">
                    <a href="mailto:privacy@vortexcubes.com" className="text-primary hover:underline">privacy@vortexcubes.com</a>
                  </p>
                  <p className="text-white font-medium text-sm">
                    <a href="mailto:contact@vortexcubes.com" className="text-primary hover:underline">contact@vortexcubes.com</a>
                  </p>
                </div>
                <div>
                  <span className="text-text-light text-xs">Resolution SLA</span>
                  <p className="text-white font-medium text-sm">Within 30 business days from receipt of grievance</p>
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
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Privacy Policy</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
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
                  <div className="grid gap-4 md:grid-cols-2">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5">
                        <div className="text-2xl mb-2">{item.icon}</div>
                        <h4 className="text-white font-medium text-sm mb-2">{item.title}</h4>
                        {item.list ? (
                          <ul className="space-y-2 text-text-light text-xs">
                            {item.list.map((li: string, j: number) => (
                              <li key={j} className="flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span dangerouslySetInnerHTML={{ __html: li }} />
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-text-light text-xs">{item.desc}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grid 3 Block */}
              {section.type === "grid-3" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <div className="grid gap-4 md:grid-cols-3">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5 text-center">
                        <div className="text-3xl mb-2">{item.icon}</div>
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
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="bg-black/30 rounded-lg p-4 border border-white/5 text-center">
                        <div className="text-2xl mb-2">{item.icon}</div>
                        <h4 className="text-white font-semibold text-xs">{item.label}</h4>
                        <p className="text-text-light text-xs mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* List Block */}
              {section.type === "list" && section.items && (
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h2 className="text-xl font-semibold text-white mb-3">{section.title}</h2>
                  <div className="space-y-3">
                    {section.items.map((item: any, i: number) => (
                      <div key={i} className="flex items-start gap-3 bg-black/30 rounded-lg p-4 border border-white/5">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <h4 className="text-white font-medium text-sm">{item.title}</h4>
                          <p className="text-text-light text-xs">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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