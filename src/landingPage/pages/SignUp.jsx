import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "../../supabaseClient";

import { useSearchParams } from "react-router-dom";

function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    gender: "Male",
    email: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });

  const [searchParams] = useSearchParams();
  const refCode = searchParams.get("ref");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   if (formData.password !== formData.confirmPassword) {
  //     setError("Password do not match");
  //     return;
  //   }

  //   setLoading(true);

  //   const { data, error: signUpError } = await supabase.auth.signUp({
  //     email: formData.email,
  //     password: formData.password,
  //   });

  //   // if (signUpError) {
  //   //   setError(signUpError.message);
  //   //   setLoading(false);
  //   //   return;
  //   // }
  //   if (signUpError) {
  //     console.log("Sign-up error:", JSON.stringify(signUpError));
  //     setError(signUpError.message || JSON.stringify(signUpError));
  //     setLoading(false);
  //     return;
  //   }

  //   // extra profile fields
  //   const { error: profileError } = await supabase
  //     .from("profiles")
  //     .update({
  //       first_name: formData.firstName,
  //       last_name: formData.lastName,
  //       username: formData.username,
  //       gender: formData.gender,
  //       referrer: formData.referrer || null,
  //     })
  //     .eq("id", data.user.id);

  //   if (profileError) {
  //     setError(profileError.message);
  //     setLoading(false);
  //     return;
  //   }

  //   setLoading(false);
  //   navigate("/verify-email");
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    // Look up referrer UUID from code first
    const codeToUse = (refCode || formData.referralCode || "")
      .toUpperCase()
      .trim();
    let referrerId = null;

    if (codeToUse) {
      const { data: referrer } = await supabase
        .from("profiles")
        .select("id")
        .eq("referral_code", codeToUse)
        .neq("id", data.user.id)
        .maybeSingle();

      if (referrer) referrerId = referrer.id;
    }

    // Single update with all fields including referred_by UUID
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        first_name: formData.firstName,
        last_name: formData.lastName,
        username: formData.username,
        gender: formData.gender,
        referred_by: referrerId,
      })
      .eq("id", data.user.id);

    if (profileError) {
      setError(profileError.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate("/dashboard");
  };

  const handleGoogleSignUp = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
    if (error) setError(error.message);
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
          <div className="p-8">
            <h1 className="text-3xl font-bold text-primary mb-8">
              Create Your Account
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={formData.gender === "Male"}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      <span className="text-sm">Male</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={formData.gender === "Female"}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      <span className="text-sm">Female</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Referrer (optional)
                </label>
                <input
                  type="text"
                  placeholder="Referral Code (optional)"
                  value={formData.referralCode || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      referralCode: e.target.value.toUpperCase(),
                    })
                  }
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <p className="text-xs text-gray-600 mt-4">
                One account per person. Multiple accounts are not allowed. By
                creating an account, you agree to our{" "}
                <Link to="/terms" className="text-accent hover:underline">
                  Terms of Use
                </Link>
                .
              </p>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-blue-700 transition mt-6"
                disabled={loading}
              >
                {loading ? "Creating account....." : "Register"}
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">OR</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-accent transition"
              >
                Sign Up with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
