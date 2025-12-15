import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Global Group USA Terms of Service - Review the terms and conditions for using our website and services.',
}

export default function TermsPage() {
  return (
    <>
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-blue-primary-950 mb-8">
              Terms of Service
            </h1>
            <p className="text-gray-600 mb-8">
              Last Updated: December 8, 2025
            </p>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                By accessing and using the Global Group USA website and services, you accept and 
                agree to be bound by these Terms of Service. If you do not agree with these terms, 
                please do not use our website or services.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                2. Services Description
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Global Group USA provides management consulting and financial engineering services 
                to enterprises, government entities, and nonprofit organizations. Specific service 
                terms are outlined in individual engagement agreements.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                3. Use of Website
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You agree to use our website only for lawful purposes and in a manner that does not:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Infringe upon the rights of others</li>
                <li>Restrict or inhibit anyone&apos;s use of the website</li>
                <li>Violate any applicable laws or regulations</li>
                <li>Transmit harmful or malicious code</li>
                <li>Collect or harvest personal data without consent</li>
              </ul>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                4. Intellectual Property
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                All content on this website, including text, graphics, logos, and software, is the 
                property of Global Group USA and protected by copyright and other intellectual 
                property laws. You may not reproduce, distribute, or create derivative works without 
                our express written permission.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                5. Professional Services
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our consulting services are provided under separate engagement agreements that 
                outline the scope, deliverables, fees, and other terms specific to each project. 
                These Terms of Service do not constitute a consulting agreement.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                6. Disclaimer of Warranties
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our website and general information are provided &quot;as is&quot; without warranties of any 
                kind, either express or implied. We do not warrant that the website will be 
                uninterrupted, error-free, or free of viruses or other harmful components.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                7. Limitation of Liability
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                To the fullest extent permitted by law, Global Group USA shall not be liable for any 
                indirect, incidental, special, or consequential damages arising from your use of our 
                website or services.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                8. Governing Law
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                These Terms of Service shall be governed by and construed in accordance with the 
                laws of the State of South Carolina, United States, without regard to its conflict 
                of law provisions.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                9. Changes to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                We reserve the right to modify these terms at any time. Changes will be effective 
                immediately upon posting to the website. Your continued use of the website after 
                changes constitutes acceptance of the modified terms.
              </p>

              <h2 className="text-2xl font-serif font-bold text-blue-primary-950 mt-8 mb-4">
                10. Contact Information
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                For questions about these Terms of Service, please contact:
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

