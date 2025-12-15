import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Global Group USA Privacy Policy - Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <>
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-blue-primary-950 mb-8">
              Privacy Policy
            </h1>
            <p className="text-gray-600 mb-8">
              Last Updated: December 8, 2025
            </p>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Global Group USA (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                information when you visit our website or use our services.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                2. Information We Collect
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may collect information about you in a variety of ways, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Personal information you provide (name, email, phone number, company)</li>
                <li>Usage data and analytics about how you interact with our website</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Information from third-party sources when applicable</li>
              </ul>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Respond to your inquiries and provide customer support</li>
                <li>Deliver our consulting services and fulfill contractual obligations</li>
                <li>Improve our website and service offerings</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Comply with legal obligations and protect our legal rights</li>
              </ul>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                4. Information Sharing
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                We do not sell your personal information. We may share your information with 
                trusted third-party service providers who assist in operating our website and 
                conducting our business, subject to confidentiality obligations.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                5. Data Security
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                We implement appropriate technical and organizational security measures to protect 
                your personal information. However, no method of transmission over the internet is 
                100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                6. Your Rights
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Access, correct, or delete your personal information</li>
                <li>Object to or restrict certain processing activities</li>
                <li>Data portability</li>
                <li>Withdraw consent where processing is based on consent</li>
              </ul>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                7. Contact Us
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                If you have questions about this Privacy Policy, please contact us at:
                <br />
                <br />
                <strong>Global Group USA</strong>
                <br />
                Email: <a href="mailto:info@globalgroupusa.com" className="text-gold-accent-600 hover:text-gold-accent-700">info@globalgroupusa.com</a>
                <br />
                Phone: <a href="tel:+18034815935" className="text-gold-accent-600 hover:text-gold-accent-700">+1 (803) 481-5935</a>
                <br />
                Address: 595 Rainbow Drive, Sumter, South Carolina, USA
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

