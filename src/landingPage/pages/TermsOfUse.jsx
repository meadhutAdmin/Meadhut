import React from 'react'

function TermsOfUse() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Terms Of Use</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-600 mb-8">Last Updated: January 5, 2026</p>

          <div className="space-y-8 text-gray-700">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
              <p className="mb-4">These Terms of Use ("Agreement") govern your access to and use of the MeadHut platform. Throughout this Agreement, "we," "us," and "our" refer to any Nigerian resident who uses an account or uses our services.</p>
              <p>By registering or using MeadHut, you agree to be bound by these Terms. If you do not agree, please do not use the platform.</p>
              <p className="mt-4">We may update these Terms at any time. Changes will be communicated via email or posted on our website. Continued use of the platform after updates means you accept the revised Terms.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">2. Eligibility & Account Registration</h2>
              <ul className="list-disc list-inside space-y-2 ml-2 mb-4">
                <li>You must be 18 years or older to use MeadHut</li>
                <li>You must provide accurate, complete, and up-to-date registration information</li>
                <li>We reserve the right to approve or decline any membership application at our sole discretion</li>
              </ul>
              
              <h3 className="font-semibold mt-4 mb-3">Account Restrictions</h3>
              <p className="mb-2">Members may not:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Create or operate more than one account</li>
                <li>Use another person's email address</li>
                <li>Use a name that infringes on someone else's rights without permission</li>
                <li>Provide false or misleading information</li>
              </ul>
              <p className="mt-4">We may suspend or permanently close accounts that violate these rules without prior notice.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">3. Member Responsibilities</h2>
              <p className="mb-2">Members Agree:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Not to abuse platform privileges</li>
                <li>Not to scan through unauthorized or illegitimate methods</li>
                <li>Not to engage in fraudulent activity</li>
                <li>To comply with all applicable laws and regulations</li>
              </ul>
              <p className="mt-4">If you disagree with these Terms or become dissatisfied, your only remedy is to discontinue use and close your account.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">4. Deposits, Refunds & Withdrawals</h2>
              <h3 className="font-semibold mb-2">Deposits</h3>
              <p className="mb-4">Deposits are non-refundable. Once a deposit is successfully completed, funds are credited to your account. No refund will be issued. Affiliate or referral commissions are credited immediately after a successful deposit.</p>

              <h3 className="font-semibold mb-2">Withdrawals</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Withdrawals are processed every Friday</li>
                <li>Payments are processed within 3-5 business days</li>
                <li>Withdrawal fee: N50</li>
                <li>Funds are sent to your registered bank account</li>
              </ul>
              <p className="mt-4">Earnings can only be used to post jobs on the platform. Earnings from deposits cannot be transferred to another member. Inactive accounts or discontinued participation may result in forfeiture of unclaimed earnings.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">5. Job & Task Policies</h2>
              <p className="mb-4">Unused jobs will be returned to the employer's account. Workers will not be paid for disapproved tasks. Employers who unjustly disapprove tasks may face account suspensions. We reserve the right to suspend accounts without notice where violations are confirmed.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">6. Privacy & Data Protection</h2>
              <p>You are responsible for keeping your account information accurate and up to date. Providing false or outdated information may result in account suspension. We protect your data using industry-standard security measures including SSL encryption, firewalls, monitoring systems, and authentication protocols. No administrator has access to user passwords.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">7. Disclaimers</h2>
              <p>Use of the platform is at your own risk. Services are provided "as is" and "as available" to the fullest extent permitted by law. MeadHut makes all warranties, express or implied.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">8. Termination</h2>
              <p>We may suspend or terminate your account at any time without prior notice if you violate these Terms. You may terminate your account by contacting info@meadhut.com. Termination does not affect prior obligations or transactions. Any remaining eligible funds will be processed accordingly.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">9. Amendments</h2>
              <p>We may amend these Terms at any time. For significant changes affecting liability, services, or withdrawal rights, at least 21 days' notice will be provided before such changes take effect.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">10. Severability</h2>
              <p>If any provision of this Agreement is found invalid or unenforceable, the remaining provisions will remain in full force and effect.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TermsOfUse
