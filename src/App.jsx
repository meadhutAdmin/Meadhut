import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./landingPage/components/Navbar";
import Home from "./landingPage/pages/Home";
import About from "./landingPage/pages/About";
import FAQ from "./landingPage/pages/FAQ";
import Contact from "./landingPage/pages/Contact";
import PrivacyPolicy from "./landingPage/pages/PrivacyPolicy";
import TermsOfUse from "./landingPage/pages/TermsOfUse";
import SignUp from "./landingPage/pages/SignUp";
import SignIn from "./landingPage/pages/SignIn";
import ForgotPassword from "./landingPage/pages/ForgotPassword";
import VerifyEmail from "./landingPage/pages/VerifyEmail";
import LandingPageLayout from "./layouts/LandingPageLayout";
import AppLayouts from "./layouts/AppLayouts";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
// {main app}
import Dashboard from "./app/src/pages/Dashboard";
import JobsAndTasks from "./app/src/pages/JobsAndTasks";
import Wallet from "./app/src/pages/Wallet";
import Messages from "./app/src/pages/Messages";
import Settings from "./app/src/pages/Settings";
import HelpSupport from "./app/src/pages/HelpSupport";
import BrowseJobs from "./app/src/pages/BrowseJobs";
import JobDetails from "./app/src/pages/JobDetails";
import PostJob from "./app/src/pages/PostJob";
import TicketDetail from "./app/src/pages/TicketDetail";
import { useAuth } from "./context/AuthContext";
import OfflineBanner from "./components/OfflineBanner";
import Referral from "./app/src/pages/Referral";

//ERROR PAGE
import NotFound from "./layouts/NotFound";

function App() {
  const { user, profile } = useAuth();
  // const [user, setUser] = useState(false);
  // const [user, setUser] = useState({
  //   name: 'Alfred Josephine',
  //   email: 'johndoe@email.com',
  //   userId: 'MH-0123456',
  //   avatar: 'AJ',
  //   balance: 100000,
  //   memberSince: 'Jan 15, 2026'
  // });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // // useEffect(() => {
  // //   // Load user data from localStorage if available
  // //   const savedUser = localStorage.getItem('meadhutUser');
  // //   if (savedUser) {
  // //     setUser(JSON.parse(savedUser));
  // //   }
  // }, []);

  // const updateUser = (updatedData) => {
  //   const newUser = { ...user, ...updatedData };
  //   setUser(newUser);
  //   localStorage.setItem('meadhutUser', JSON.stringify(newUser));
  // };

  return (
    <Router>
      <OfflineBanner />
      <Routes>
        <Route element={<LandingPageLayout user={user} />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route
            path="/signup"
            element={
              <PublicOnlyRoute>
                <SignUp />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <PublicOnlyRoute>
                <SignIn />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicOnlyRoute>
                <ForgotPassword />
              </PublicOnlyRoute>
            }
          />
          <Route path="/verify-email" element={<VerifyEmail />} />
        </Route>

        {/* {APP} */}

        <Route element={<AppLayouts user={profile} />}>
          <Route path="/dashboard" element={<Dashboard user={profile} />} />
          <Route path="/jobs-tasks" element={<JobsAndTasks user={profile} />} />
          <Route path="/wallet" element={<Wallet user={profile} />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<Settings user={profile} />} />
          <Route path="/help-support" element={<HelpSupport />} />
          <Route path="/browse-jobs" element={<BrowseJobs />} />
          <Route path="/job-details/:id" element={<JobDetails />} />
          <Route path="/post-job" element={<PostJob user={profile} />} />
          <Route path="/ticket/:id" element={<TicketDetail />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/referral" element={<Referral />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
