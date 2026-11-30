import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Clock,
  RefreshCw,
  LogOut,
  GraduationCap,
  Mail,
  User,
  ShieldCheck,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { fetchCurrentUser, clearUserData } from "../../redux/slices/userSlice";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

const PendingApproval = () => {
  const { userData } = useSelector((state) => state.user);
  const [checking, setChecking] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Check Approval Status
  const handleCheckStatus = async () => {
    setChecking(true);
    try {
      const resultAction = await dispatch(fetchCurrentUser());
      setChecking(false);

      if (fetchCurrentUser.fulfilled.match(resultAction)) {
        const user = resultAction.payload;

        if (user.role === "educator" && user.educatorApprovalStatus === "approved") {
          toast.success("🎉 Congratulations! Your educator account has been approved.");
          navigate("/educator/dashboard");
        } else if (user.role === "student" && user.educatorApprovalStatus === "rejected") {
          toast.info("Your educator application was not approved. You can continue learning as a student.");
          navigate("/student/dashboard");
        } else {
          toast.info("Your application is still under review by our admin team.");
        }
      } else {
        toast.error("Failed to check status. Please try again.");
      }
    } catch {
      setChecking(false);
      toast.error("An error occurred while checking status.");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await axios.get(`${BASE_URL}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(clearUserData());
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      dispatch(clearUserData());
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/40 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100 dark:border-gray-700/60 rounded-3xl shadow-2xl p-6 sm:p-10 relative z-10"
      >
        {/* Header Icon */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-2xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-inner">
              <Clock className="w-10 h-10 animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 rounded-full p-1 shadow-md">
              <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-white text-[10px] font-bold">
                !
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-3 border border-amber-200/60 dark:border-amber-800/40">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            Application Under Review
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Educator Registration Pending
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 max-w-md">
            Thank you for applying to teach on SkillBridge! Your educator profile is currently awaiting verification and approval by our admin team.
          </p>
        </div>

        {/* Applicant Details Card */}
        <div className="mt-8 bg-gray-50 dark:bg-gray-900/60 rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-gray-800">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Application Details
          </h3>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <User className="w-4 h-4" /> Applicant Name
              </span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {userData?.name || "Educator"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email Address
              </span>
              <span className="font-semibold text-gray-800 dark:text-gray-200 break-all">
                {userData?.email || "—"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Requested Role
              </span>
              <span className="font-semibold capitalize text-indigo-600 dark:text-indigo-400">
                {userData?.role || "Educator"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Approval Status
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Pending Admin Review
              </span>
            </div>
          </div>
        </div>

        {/* Informational Notice */}
        <div className="mt-5 p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100/80 dark:border-indigo-900/40">
          <p className="text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed">
            💡 <strong>What happens next?</strong> Once approved, you will automatically gain access to create and publish courses, author quizzes, manage lectures, and track analytics on your Educator Dashboard.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3">
          <button
            onClick={handleCheckStatus}
            disabled={checking}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-600/25 transition-all duration-200 disabled:opacity-60 active:scale-[0.98]"
          >
            <RefreshCw className={`w-4 h-4 ${checking ? "animate-spin" : ""}`} />
            {checking ? "Checking Status..." : "Check Approval Status"}
          </button>

          <button
            onClick={() => navigate("/student/dashboard")}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-700/60 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium transition-all duration-200 active:scale-[0.98]"
          >
            <BookOpen className="w-4 h-4" />
            Continue to Student Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 text-xs font-medium transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PendingApproval;
