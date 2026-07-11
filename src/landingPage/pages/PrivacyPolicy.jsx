import React from 'react'

function PrivacyPolicy() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-600 mb-8">Last Updated: January 5, 2026</p>

          <div className="space-y-8 text-gray-700">
            <p>Welcome to MeadHut.com. Your privacy is important to us. By accessing or using our platform, you confirm that you have read, understood, and agreed to this Privacy Policy. We may update this Policy from time to time. Any changes will be posted on our website. Your continued use of our services after updates means you accept the revised Privacy Policy.</p>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">1. Overview</h2>
              <p className="mb-4">This Privacy Policy explains:</p>
              <ol className="list-decimal list-inside space-y-2 ml-2">
                <li>What information we collect</li>
                <li>How we use it</li>
                <li>How we share it</li>
                <li>How we store and protect it</li>
                <li>Your rights regarding your personal information</li>
              </ol>
              <p className="mt-4">MeadHut is built on trust. We are committed to handling your data responsibly, transparently, and in compliance with applicable laws.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
              <p className="mb-4">To provide our services, we collect certain information, including:</p>
              
              <h3 className="font-semibold mt-4 mb-2">a. Information You Provide:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2 mb-4">
                <li>Details submitted during account registration</li>
                <li>Information provided when applying for services</li>
                <li>Communications via email, chat, phone, or support requests</li>
                <li>Payment and bank details for transactions</li>
              </ul>

              <h3 className="font-semibold mb-2">b. Information Collected Automatically:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2 mb-4">
                <li>Device and browser information</li>
                <li>IP addresses and access logs</li>
                <li>Frequency and duration of website visits</li>
                <li>Usage behavior and interaction with our platform</li>
              </ul>

              <h3 className="font-semibold mb-2">c. Information from Service Use:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Transaction history</li>
                <li>Participation in promotions, referral, or marketing programs</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Provide and manage your account</li>
                <li>Process deposits, withdrawals, and transactions</li>
                <li>Respond to inquiries and support requests</li>
                <li>Improve our services and user experience</li>
                <li>Develop marketing programs and notify you of relevant updates</li>
                <li>Detect and prevent fraud, money laundering, and other unlawful activities</li>
              </ul>
              <p className="mt-4">We only use your information for legitimate business and legal purposes.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">4. How We Share Your Information</h2>
              <p className="mb-4">We may share your information with:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Service providers and payment processors</li>
                <li>Banks and financial institutions</li>
                <li>Identity verification partners</li>
                <li>Regulatory authorities or law enforcement agencies (when required by law)</li>
              </ul>
              <p className="mt-4">We do not sell your personal information. We may also use aggregated, non-identifiable data to analyze trends and improve marketing efforts. This type of data does not personally identify you.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">5. Data Storage & Security</h2>
              <p className="mb-4">Your information may be stored within or outside Nigeria. Wherever your data is processed, we apply appropriate security standards to protect it. We use:</p>
              <ul className="list-disc list-inside space-y-2 ml-2 mb-4">
                <li>Encryption technologies</li>
                <li>Firewalls and secure servers</li>
                <li>Authentication systems</li>
                <li>Monitoring and fraud prevention tools</li>
              </ul>
              <p>While we take strong precautions, no internet transmission is completely secure. In the event of a security incident, we will notify affected users immediately. You are responsible for keeping your password and login details confidential. If you suspect unauthorized access, contact us immediately.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">6. Your Rights</h2>
              <p className="mb-4">Depending on applicable laws, you may have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your personal information</li>
                <li>Restrict or object to certain processing activities</li>
                <li>Restrict or object to certain processing activities when required by law or regulatory obligations</li>
              </ul>
              <p className="mt-4">However, we may retain certain information where required by law or regulatory obligations.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">7. Changes To This Policy</h2>
              <p>We may update this Privacy Policy from time to time. Updates will be posted on our website. We encourage you to review this page periodically to stay informed about how we protect your information.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">8. Contact Us</h2>
              <p>If you have questions about this Privacy Policy or how we handle your data, please contact us:</p>
              <p className="mt-4">
                Email: info@meadhut.com<br />
                Website: www.meadhut.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy
