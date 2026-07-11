import React, { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../supabaseClient";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left side */}
          <div className="bg-secondary text-white p-8 flex flex-col justify-center">
            <div className="mb-8">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4">
                <span className="text-secondary font-bold text-2xl">M</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">
                Helping businesses scale, while professionals find steady work.
              </h2>
              <p className="text-gray-300 mb-6">
                Join our growing community of 250+ Nigerians.
              </p>
              <p className="text-sm text-gray-400">Already have an account?</p>
              <Link
                to="/signin"
                className="text-accent font-semibold hover:underline"
              >
                Sign in
              </Link>
            </div>
          </div>

          {/* Right side */}
          <div className="p-8 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-primary mb-4">
              Forgot Password
            </h1>

            {!submitted ? (
              <>
                <p className="text-gray-600 mb-8">
                  No problem. Enter your email address and we&apos;ll send you a
                  link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                    />
                  </div>
                  {error && <p className="text-red-500 text-sm">{error} </p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                  >
                    {loading ? "Sending....." : "Email Password Reset Link"}
                  </button>
                </form>
              </>
            ) : (
              <div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                  <p className="text-green-800">
                    We have sent a password reset link to{" "}
                    <strong>{email}</strong>. Please check your email and follow
                    the instructions to reset your password.
                  </p>
                </div>
                <Link
                  to="/signin"
                  className="text-accent font-semibold hover:underline"
                >
                  Back to Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
