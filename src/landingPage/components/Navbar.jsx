import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    if (user) fetchBalance();
  }, [user]);

  const fetchBalance = async () => {
    const { data } = await supabase
      .from("wallets")
      .select("available_balance")
      .eq("user_id", user.id)
      .single();
    setBalance(data?.available_balance || 0);
  };

  return (
    <nav className="bg-secondary text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="font-bold text-2xl text-white">
            MEADHUT
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/about" className="hover:text-accent transition">
              About
            </Link>
            <Link to="/faq" className="hover:text-accent transition">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-accent transition">
              Contact Us
            </Link>
            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg bg-accent text-white hover:bg-blue-700 transition"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/signin"
                className="px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent hover:text-white transition"
              >
                Log In
              </Link>
            )}
            {user ? (
              <Link
                to="/wallet"
                className="px-4 py-2 rounded-lg bg:grey- text-white hover:bg-blue-700 transition"
              >
                ₦{Number(balance).toLocaleString()}
              </Link>
            ) : (
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-accent text-white hover:bg-blue-700 transition"
              >
                Register
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700">
            <Link
              to="/about"
              className="block py-2 hover:text-accent transition"
            >
              About
            </Link>

            <Link to="/faq" className="block py-2 hover:text-accent transition">
              FAQ
            </Link>
            <Link
              to="/contact"
              className="block py-2 hover:text-accent transition"
            >
              Contact Us
            </Link>
            {user ? (
              <Link
                to="/dashboard"
                className="block py-2 hover:text-accent transition"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="block py-2 hover:text-accent transition"
                >
                  Log In
                </Link>

                <Link
                  to="/signup"
                  className="block py-2 hover:text-accent transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
