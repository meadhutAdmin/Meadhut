import React from 'react'

import { Link } from 'react-router-dom'
import { Shield, Zap, Users } from 'lucide-react'

function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">About MeadHut</h1>
          <p className="text-xl text-gray-300">Nigeria's trusted marketplace for micro-jobs and freelance services. Where tasks meet skilled, trusted professionals.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-8">Our Mission</h2>
          <p className="text-gray-700 text-center mb-8 text-lg leading-relaxed">
            MeadHut exists to unlock economic opportunities across Nigeria by connecting businesses with reliable local talent. We empower people to earn online through flexible work while helping businesses grow efficiently with trusted, on-demand professionals.
          </p>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">What We Do</h2>
          <p className="text-center text-gray-600 mb-12">Empowering skills, creating opportunities across Nigeria.</p>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Employers side */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-8">For Employers</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Shield size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Social Media Engagement</h4>
                    <p className="text-gray-600">Boosting visibility, increasing interactions, and growing online audience across social platforms.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Content & Digital Tasks</h4>
                    <p className="text-gray-600">Writing, data entry, website testing, and creating useful digital content.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Mobile App Testing</h4>
                    <p className="text-gray-600">Installing, testing, reviewing, and providing feedback on mobile applications.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Workers side */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-8">For Workers</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Zap size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Research & Data Collection</h4>
                    <p className="text-gray-600">Conducting online research, gathering data, and verifying information.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Zap size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Video Interaction</h4>
                    <p className="text-gray-600">Watching videos, reviewing content, and completing engagement tasks on video platforms.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Zap size={32} className="text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg">Survey & Insights</h4>
                    <p className="text-gray-600">Participating in surveys, sharing feedback, and providing valuable opinions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Shield size={48} className="mx-auto text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3 text-primary">Safety & Protection</h3>
              <p className="text-gray-600">Your information and earnings are safeguarded with top-tier industry-grade security measures.</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Zap size={48} className="mx-auto text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3 text-primary">Fast & Reliable</h3>
              <p className="text-gray-600">Quick task completion, timely payments, and streamlined processes that save time.</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Users size={48} className="mx-auto text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3 text-primary">People-Powered Community</h3>
              <p className="text-gray-600">Connecting and supporting workers and businesses across Nigeria through shared economic opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-accent to-blue-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join A Growing Community Of Doers</h2>
          <p className="text-lg mb-8">250+ Nigerians hiring and earning on MeadHut</p>
          <Link to="/signup" className="px-8 py-3 bg-white text-accent font-semibold rounded-lg hover:bg-gray-100 transition">
            Join Free Today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
