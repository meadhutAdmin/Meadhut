import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";
import { toast } from "react-toastify";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    mobile: "",
    email: "",
    dateOfBirth: "",
  });

  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [saving, setSaving] = useState(false);

  const { user, profile, fetchProfile } = useAuth();

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [bankAccounts, setBankAccounts] = useState([]);

  const [newBankData, setNewBankData] = useState({
    bankName: "",
    accountName: "",
    accountNumber: "",
  });

  const [showAddBank, setShowAddBank] = useState(false);

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: false,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    darkMode: true,
  });

  // responsive checker
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const resize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (profile) {
      setFormData({
        firstName: profile.first_name || "",
        lastName: profile.last_name || "",
        username: profile.username || "",
        mobile: profile.mobile || "",
        email: profile.email || "",
        dateOfBirth: profile.date_of_birth || "",
      });
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      fetchBankAccounts();
    }
  }, [user]);

  const fetchBankAccounts = async () => {
    const { data, error } = await supabase
      .from("bank_accounts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setBankAccounts(data || []);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    const { error } = await supabase
      .from("profiles")
      .update({
        first_name: formData.firstName,
        last_name: formData.lastName,
        username: formData.username,
        mobile: formData.mobile,
        email: formData.email,
        date_of_birth: formData.dateOfBirth || null,
      })
      .eq("id", user.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    await fetchProfile(user.id);

    toast.success("Profile updated successfully");
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (passwordData.new !== passwordData.confirm) {
      toast.error("Passwords don't match");
      return;
    }

    if (passwordData.new.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setSaving(true);

    const { error } = await supabase.auth.updateUser({
      password: passwordData.new,
    });

    setSaving(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Password changed");

    setPasswordData({
      current: "",
      new: "",
      confirm: "",
    });
  };

  const handleAddBank = async (e) => {
    e.preventDefault();

    if (
      !newBankData.bankName ||
      !newBankData.accountName ||
      !newBankData.accountNumber
    )
      return;

    setSaving(true);

    const { error } = await supabase.from("bank_accounts").insert({
      user_id: user.id,
      bank_name: newBankData.bankName,
      account_name: newBankData.accountName,
      account_number: newBankData.accountNumber,
      is_default: bankAccounts.length === 0,
    });

    setSaving(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setNewBankData({
      bankName: "",
      accountName: "",
      accountNumber: "",
    });

    setShowAddBank(false);

    fetchBankAccounts();

    toast.success("Bank account added successfully!");
  };

  const handleDeleteBank = async (id) => {
    const { error } = await supabase
      .from("bank_accounts")
      .delete()
      .eq("id", id)
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    fetchBankAccounts();
  };

  const handleSetDefault = async (id) => {
    setSaving(true);
    const { error } = await supabase.rpc("set_default_bank_account", {
      account_id: id,
      target_user_id: user.id,
    });
    setSaving(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    fetchBankAccounts();
  };

  const handleNotificationToggle = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  return (
    <div className="w-full min-h-screen px-2 md:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden w-full">
        {/* MOBILE TABS */}
        {isMobile && (
          // <div className="flex w-full overflow-x-auto border-b bg-gray-50 scrollbar-hide">
          <div className="grid  grid-cols-[70px_70px_70px] gap-3 w-full overflow-x-auto border-b bg-gray-50 scrollbar-hide">
            {[
              "profile",
              "security",
              "bank",
              "preferences",
              "notifications",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 min-w-max px-4 py-4 whitespace-nowrap text-sm font-medium ${
                  activeTab === tab
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-700"
                }`}
              >
                {tab === "bank"
                  ? "Bank Details"
                  : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        )}

        <div className="flex">
          {/* DESKTOP SIDEBAR */}
          {!isMobile && (
            <div className="w-48 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0">
              {[
                "profile",
                "security",
                "bank",
                "preferences",
                "notifications",
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 text-left font-medium border-l-4 ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600 bg-white"
                      : "border-transparent text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {tab === "bank"
                    ? "Bank Details"
                    : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          )}

          <div className="flex-1 w-full p-4 md:p-8">
            {activeTab === "profile" && (
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Profile Information
                </h2>

                <p className="text-sm text-gray-600 mb-6">
                  Update your personal information
                </p>

                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          firstName: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />

                    <input
                      type="text"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          lastName: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />

                    <input
                      type="text"
                      placeholder="Username"
                      value={formData.username}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          username: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />

                    <input
                      type="tel"
                      placeholder="Mobile"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mobile: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />

                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />

                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dateOfBirth: e.target.value,
                        })
                      }
                      className="px-4 py-2 border rounded-lg w-full"
                    />
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                    {saving ? "Saving..." : "Save Update"}
                  </button>
                </form>
              </div>
            )}

            {activeTab === "security" && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Security</h2>

                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div className="relative">
                    <input
                      type={showPasswords.new ? "text" : "password"}
                      placeholder="New Password"
                      value={passwordData.new}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          new: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg pr-10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords({
                          ...showPasswords,
                          new: !showPasswords.new,
                        })
                      }
                      className="absolute right-3 top-2"
                    >
                      {showPasswords.new ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <ul className="text-sm space-y-1">
                      <li>• At least 8 characters</li>
                      <li>• Lowercase letter</li>
                      <li>• Uppercase letter</li>
                      <li>• One number</li>
                      <li>• Special character</li>
                    </ul>
                  </div>

                  <div className="relative">
                    <input
                      type={showPasswords.confirm ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={passwordData.confirm}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirm: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg pr-10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords({
                          ...showPasswords,
                          confirm: !showPasswords.confirm,
                        })
                      }
                      className="absolute right-3 top-2"
                    >
                      {showPasswords.confirm ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                    Change Password
                  </button>
                </form>
              </div>
            )}

            {activeTab === "bank" && (
              <div>
                <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-semibold">Bank Details</h2>

                    <p className="text-sm text-gray-600">
                      Add your bank account
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAddBank(!showAddBank)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    <Plus size={18} className="inline" />
                    Add Bank
                  </button>
                </div>

                {showAddBank && (
                  <form
                    onSubmit={handleAddBank}
                    className="space-y-4 border p-5 rounded-lg mb-6"
                  >
                    <input
                      className="w-full border px-4 py-2 rounded-lg"
                      placeholder="Bank Name"
                      value={newBankData.bankName}
                      onChange={(e) =>
                        setNewBankData({
                          ...newBankData,
                          bankName: e.target.value,
                        })
                      }
                    />

                    <input
                      className="w-full border px-4 py-2 rounded-lg"
                      placeholder="Account Name"
                      value={newBankData.accountName}
                      onChange={(e) =>
                        setNewBankData({
                          ...newBankData,
                          accountName: e.target.value,
                        })
                      }
                    />

                    <input
                      className="w-full border px-4 py-2 rounded-lg"
                      placeholder="Account Number"
                      value={newBankData.accountNumber}
                      onChange={(e) =>
                        setNewBankData({
                          ...newBankData,
                          accountNumber: e.target.value,
                        })
                      }
                    />

                    <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                      Add Bank Account
                    </button>
                  </form>
                )}

                {bankAccounts.map((account) => (
                  <div
                    key={account.id}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 border p-4 rounded-lg mb-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        {account.bank_name}
                      </p>

                      <p className="text-sm text-gray-600 mt-1">
                        {account.account_number} • {account.account_name}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      {account.is_default && (
                        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded">
                          Default
                        </span>
                      )}
                      {!account.is_default && (
                        <button
                          onClick={() => handleSetDefault(account.id)}
                          className="text-blue-600"
                        >
                          Default
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteBank(account.id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="border rounded-lg p-6">
                <h2 className="text-2xl font-semibold">Preferences</h2>

                <div className="flex justify-between mt-6">
                  <span>Dark Mode</span>

                  <input
                    type="checkbox"
                    checked={preferences.darkMode}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        darkMode: e.target.checked,
                      })
                    }
                  />
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="border rounded-lg p-6">
                <h2 className="text-2xl font-semibold mb-5">Notifications</h2>

                {Object.keys(notifications).map((key) => (
                  <div key={key} className="flex justify-between border-b py-4">
                    <span>{key}</span>

                    <input
                      type="checkbox"
                      checked={notifications[key]}
                      onChange={() => handleNotificationToggle(key)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
