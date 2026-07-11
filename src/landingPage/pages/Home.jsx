import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Zap,
  Shield,
  Briefcase,
  CheckCircle,
  Headphones,
} from "lucide-react";
import hero from "/hero.jpg";

function Home() {
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${hero})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#white",
  };
  return (
    <div>
      {/* Hero Section */}
      <section
        className="bg-gradient-to-b from-secondary to-blue-900 text-white py-20 px-4"
        style={heroStyle}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">
            Confidence In Every Task, Results You Can Trust.
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Nigeria's trusted marketplace for micro-jobs and freelance services.
            Where tasks meet skilled, trusted professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              to="/signup"
              className="px-8 py-3 bg-white text-secondary font-semibold rounded-lg hover:bg-blue-900 hover:text-white transition"
            >
              I want to hire
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg  hover:bg-blue-900 hover:text-white transition"
            >
              I want to work
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row gap-8 justify-center text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span>Free to Join</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span>200+ Users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Scale Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">
            Ready To Scale Your Business Efficiently?
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Hire skilled workers for any task and pay for completed task
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Users size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">
                Access 250+ Skilled Workers
              </h3>
              <p className="text-sm text-gray-600">
                Find the right professionals for your needs
              </p>
            </div>
            <div className="text-center">
              <Zap size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Cost Effective Pricing</h3>
              <p className="text-sm text-gray-600">
                Transparent and competitive rates
              </p>
            </div>
            <div className="text-center">
              <CheckCircle size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Quick Task Completion</h3>
              <p className="text-sm text-gray-600">
                Efficient service delivery
              </p>
            </div>
            <div className="text-center">
              <Shield size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Quality Assurance</h3>
              <p className="text-sm text-gray-600">
                Vetted and secured professionals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Want Steady Work Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">
            Want Steady Work Opportunities?
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Find tasks, do the work, and earn securely.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Briefcase size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Multiple Job Categories</h3>
              <p className="text-sm text-gray-600">Diverse opportunities</p>
            </div>
            <div className="text-center">
              <Zap size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Flexible Schedule</h3>
              <p className="text-sm text-gray-600">Work when you want</p>
            </div>
            <div className="text-center">
              <CheckCircle size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Weekly Payments</h3>
              <p className="text-sm text-gray-600">Quick payouts</p>
            </div>
            <div className="text-center">
              <Shield size={40} className="mx-auto text-accent mb-4" />
              <h3 className="font-semibold mb-2">Verified & Secured</h3>
              <p className="text-sm text-gray-600">Safe transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">
            Get Started
          </h2>
          <p className="text-center text-gray-600 mb-12">
            How it works in 3 easy steps away
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For Employers */}
            <div>
              <h3 className="text-xl font-bold text-center mb-8 text-primary">
                For Employers
              </h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Post Jobs</h4>
                    <p className="text-sm text-gray-600">
                      Create a job with your requirements and your budget in
                      minutes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Workers Apply</h4>
                    <p className="text-sm text-gray-600">
                      Skilled workers complete the work and submit for review
                      and approval.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Pay For Results</h4>
                    <p className="text-sm text-gray-600">
                      Pay only when you're satisfied, and tasks are completed on
                      your timeline.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Workers */}
            <div>
              <h3 className="text-xl font-bold text-center mb-8 text-primary">
                For Workers
              </h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Sign Up Free</h4>
                    <p className="text-sm text-gray-600">
                      Browse available jobs and choose tasks that match your
                      skills.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Browse & Complete</h4>
                    <p className="text-sm text-gray-600">
                      Complete the work and submit for review and approval.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">Get Paid</h4>
                    <p className="text-sm text-gray-600">
                      Get paid securely after work approval and sit on your task
                      machine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Earn As Others Earn Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-accent to-blue-700 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Earn As Others Earn</h2>
          <p className="text-lg mb-8">
            Share your referral link and when others use it, automatically
            credited to your account.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="text"
              value="https://meadhut.com/referrals"
              readOnly
              className="px-4 py-3 rounded-lg text-secondary flex-1"
            />
            <button className="px-6 py-3 bg-white text-accent font-semibold rounded-lg hover:bg-gray-100 transition">
              View Referrals
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            What Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John Doe",
                role: "Employer",
                text: "Great service and reliable workers. Tasks are completed on time and to high quality.",
              },
              {
                name: "Jane Smith",
                role: "Worker",
                text: "Excellent platform to earn money. Easy to use and payments are always on time.",
              },
              {
                name: "Mike Johnson",
                role: "Employer",
                text: "Best marketplace for finding skilled professionals. Highly recommended!",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-lg ${idx === 1 ? "bg-accent text-white" : "bg-gray-50"}`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className={`mb-4 ${idx === 1 ? "" : "text-gray-700"}`}>
                  {testimonial.text}
                </p>
                <p className="font-semibold">{testimonial.name}</p>
                <p
                  className={`text-sm ${idx === 1 ? "text-blue-100" : "text-gray-600"}`}
                >
                  {testimonial.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-accent to-blue-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join A Growing Community Of Doers
          </h2>
          <p className="text-lg mb-8">
            250+ Nigerians hiring and earning on MeadHut
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-3 bg-white text-accent font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              I want to hire
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-accent transition"
            >
              I want to work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
