import React, {
  createContext,
  use,
  useContext,
  useEffect,
  useState,
} from "react";
import { supabase } from "../supabaseClient";
import { toast } from "react-toastify";

const AuthContext = createContext({});

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(function () {
    //Get Initial Session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchProfile(session.user.id).then(() => {
          setUser(session.user);
        });
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    //Listen for auth Changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchProfile(session.user.id).then(() => {
          setUser(session.user);
        });
      } else {
        setUser(null);
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(userId) {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    // Block check — sign out immediately if blocked
    if (data?.is_blocked) {
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      setLoading(false);
      // Store block reason so SignIn can show it
      localStorage.setItem(
        "blocked_reason",
        data.block_reason || "Your account has been blocked. Contact support.",
      );
      window.location.href = "/signin";
      return;
    }

    setProfile(data);
    setLoading(false);
    fetchUnreadCount(userId);
  }
  const fetchUnreadCount = async (userId) => {
    const { count } = await supabase
      .from("notifications")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("is_read", false);

    setUnreadNotifications(count || 0);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    toast.success("Successfully logged-out", { position: "top-center" });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signOut,
        fetchProfile,
        unreadNotifications,
        setUnreadNotifications,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
