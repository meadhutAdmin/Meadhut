import React from 'react'

import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion'

function FAQ() {
  const generalFAQ = [
    {
      title: 'What is MeadHut?',
      content: 'MeadHut is Nigeria\'s trusted marketplace for micro-jobs and freelance services where tasks meet skilled, trusted professionals. We connect businesses needing work done with reliable workers looking for flexible income opportunities.'
    },
    {
      title: 'Who are Employers?',
      content: 'Employers are businesses, entrepreneurs, and individuals who post jobs and tasks on MeadHut looking for skilled workers to complete various tasks such as content creation, data entry, app testing, and more.'
    },
    {
      title: 'Who are Workers?',
      content: 'Workers are skilled individuals who browse available jobs on MeadHut and complete tasks posted by employers. They earn money by successfully completing assigned work and meeting quality standards.'
    },
    {
      title: 'How many accounts can I have?',
      content: 'Each user can only have one account on MeadHut. Creating multiple accounts is not allowed and may result in suspension of all accounts.'
    },
    {
      title: 'What is Success Rate?',
      content: 'Your success rate is a percentage calculated based on the number of tasks you completed successfully compared to total tasks. A higher success rate helps build credibility on the platform.'
    }
  ]

  const employerFAQ = [
    {
      title: 'How do I post proper jobs and get them approved?',
      content: 'To post a job, create a job with clear requirements and your budget. Submit the job for review. Our team will approve quality jobs within 24-48 hours. Ensure your job description is detailed and realistic.'
    },
    {
      title: 'How do I fund my jobs?',
      content: 'You can fund your jobs using various payment methods available on our platform. Choose the method that works best for you and follow the secure payment process to add funds to your account.'
    },
    {
      title: 'What is MeadHut Business?',
      content: 'MeadHut Business is our premium service for larger organizations and enterprises looking to scale their hiring needs with dedicated support and custom solutions.'
    },
    {
      title: 'Can I stop a job offer it has started?',
      content: 'You cannot cancel a job once it has started. However, if there are issues with the worker\'s progress, you can contact our support team to discuss resolution options.'
    }
  ]

  const workerFAQ = [
    {
      title: 'How do I submit proper proofs?',
      content: 'When submitting work, provide clear evidence that you completed the task. This could be screenshots, documents, links, or any proof required by the employer. Quality submissions get approved faster.'
    },
    {
      title: 'Why can\'t I perform jobs?',
      content: 'Several reasons could prevent you from performing jobs: low success rate, account verification issues, or violations of platform policies. Contact support for specific details about your account.'
    },
    {
      title: 'How do I report a declined task?',
      content: 'If your task is declined, review the employer\'s feedback to understand what went wrong. You can appeal the decision through our support system if you believe the decline was unfair.'
    },
    {
      title: 'Can I use my earnings to post jobs?',
      content: 'Yes! You can use your earned money to post jobs on the platform. Your earnings are credited to your account wallet and can be used for various purposes including posting jobs.'
    }
  ]

  const paymentFAQ = [
    {
      title: 'What are Deposits and Withdrawals?',
      content: 'Deposits are funds you add to your account to pay for jobs. Withdrawals are when you transfer your earnings from completed tasks to your bank account. Both processes are secure and straightforward.'
    },
    {
      title: 'Are there fees on Deposits?',
      content: 'Deposit fees vary depending on your payment method. When making a deposit, you\'ll see the applicable fee before confirming the transaction.'
    },
    {
      title: 'What are pending funds?',
      content: 'Pending funds are payments that haven\'t been released yet. They become available in your wallet after the employer approves your work. Check your pending funds section to track outstanding payments.'
    },
    {
      title: 'Why is my wallet balance different from my earnings?',
      content: 'Your wallet balance reflects available funds, while your earnings include pending payments and completed transactions. Pending earnings become part of your wallet balance once approved by employers.'
    },
    {
      title: 'What happens if a job is disapproved or stopped?',
      content: 'If a job is disapproved, the payment is not released. If a job is stopped, any pending payments may be forfeited depending on the circumstances. Our support team can assist with disputes.'
    },
    {
      title: 'How much should I pay per task?',
      content: 'Task pricing depends on complexity, time required, and the current market rate. Research similar tasks on the platform and set a rate that attracts quality workers while reflecting the work\'s value.'
    }
  ]

  const securityFAQ = [
    {
      title: 'How do I keep my account secure?',
      content: 'Use a strong, unique password, enable two-factor authentication, keep your login credentials confidential, and never share your account details. Regularly review your account activity.'
    },
    {
      title: 'Will MeadHut ever ask for password or OTP?',
      content: 'No, MeadHut will never ask you for your password or OTP via email, phone, or any communication channel. Always keep these details confidential.'
    },
    {
      title: 'What is duplicate screenshot detection?',
      content: 'This is our fraud prevention system that detects when workers submit the same screenshots for multiple tasks. Using duplicate proofs violates our policies and may result in account suspension.'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300">Everything you need to know about using MeadHut</p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* General */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-primary text-center mb-8">General</h2>
            <Accordion items={generalFAQ} />
          </div>

          {/* Employers */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-primary text-center mb-8">Employers</h2>
            <Accordion items={employerFAQ} />
          </div>

          {/* Workers */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-primary text-center mb-8">Workers</h2>
            <Accordion items={workerFAQ} />
          </div>

          {/* Payments */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-primary text-center mb-8">Payments</h2>
            <Accordion items={paymentFAQ} />
          </div>

          {/* Security */}
          <div>
            <h2 className="text-2xl font-bold text-primary text-center mb-8">Security</h2>
            <Accordion items={securityFAQ} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-accent to-blue-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Need More Help?</h2>
          <p className="text-lg mb-8">Can&apos;t find your answer? Contact our support team and we&apos;ll be happy to help.</p>
          <Link to="/contact" className="px-8 py-3 bg-white text-accent font-semibold rounded-lg hover:bg-gray-100 transition">
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  )
}

export default FAQ
