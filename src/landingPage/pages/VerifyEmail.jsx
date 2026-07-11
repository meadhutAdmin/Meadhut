import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import { toast } from "react-toastify";

function VerifyEmail() {
  const navigate = useNavigate();

  const handleResend = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.user?.email) {
      await supabase.auth.resend({
        type: "signup",
        email: session.user.email,
      });
      toast.success("Verification email resent!");
    } else {
      navigate("/signup");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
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

          <div className="p-8 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-primary mb-4">
              Check Your Email
            </h1>
            <p className="text-gray-600 mb-4">
              We've sent a verification link to your email address. Click the
              link in the email to activate your account.
            </p>
            <p className="text-sm text-gray-500 mb-8">
              If you don't see it, check your spam folder.
            </p>

            <p className="text-sm text-gray-600">
              Didn't receive it?{" "}
              <button
                onClick={handleResend}
                className="text-accent font-semibold hover:underline"
              >
                Resend verification email
              </button>
            </p>

            <div className="mt-6">
              <Link
                to="/signin"
                className="text-accent font-semibold hover:underline text-sm"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;
