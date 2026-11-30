import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  UserCheck,
  CheckCircle,
  XCircle,
  Loader2,
  Clock,
  Mail,
  Calendar,
  AlertTriangle,
  RefreshCw,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import {
  fetchEducatorRequests,
  approveEducatorRequest,
  rejectEducatorRequest,
} from "../../redux/slices/adminSlice";

const EducatorRequests = () => {
  const dispatch = useDispatch();

  const {
    educatorRequests = [],
    educatorRequestsLoading,
    educatorRequestsError,
    actionLoading,
  } = useSelector((state) => state.admin);

  const [search, setSearch] = useState("");
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: null, // "approve" or "reject"
    user: null,
  });

  useEffect(() => {
    dispatch(fetchEducatorRequests());
  }, [dispatch]);

  // Filter requests by search query
  const filteredRequests = educatorRequests.filter(
    (req) =>
      req.name?.toLowerCase().includes(search.toLowerCase()) ||
      req.email?.toLowerCase().includes(search.toLowerCase())
  );

  // Open Confirmation Modal
  const openConfirmModal = (type, user) => {
    setModalState({
      isOpen: true,
      type,
      user,
    });
  };

  // Close Confirmation Modal
  const closeConfirmModal = () => {
    setModalState({
      isOpen: false,
      type: null,
      user: null,
    });
  };

  // Handle Approve Confirm
  const handleApprove = async () => {
    if (!modalState.user || actionLoading) return;
    const userId = modalState.user._id;

    try {
      const result = await dispatch(approveEducatorRequest(userId));
      if (approveEducatorRequest.fulfilled.match(result)) {
        toast.success(`Successfully approved ${modalState.user.name} as an Educator!`);
      } else {
        toast.error(result.payload || "Failed to approve educator");
      }
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      closeConfirmModal();
    }
  };

  // Handle Reject Confirm
  const handleReject = async () => {
    if (!modalState.user || actionLoading) return;
    const userId = modalState.user._id;

    try {
      const result = await dispatch(rejectEducatorRequest(userId));
      if (rejectEducatorRequest.fulfilled.match(result)) {
        toast.info(
          `Application rejected. ${modalState.user.name}'s role changed to student.`
        );
      } else {
        toast.error(result.payload || "Failed to reject educator request");
      }
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      closeConfirmModal();
    }
  };

  return (
    <div className="w-full pb-10">
      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
            <UserCheck size={28} />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Educator Requests (Accept / Reject)
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Review and approve pending educator applications
            </p>
          </div>
        </div>

        {/* Refresh and Search Tools */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
            />
          </div>

          <button
            onClick={() => dispatch(fetchEducatorRequests())}
            disabled={educatorRequestsLoading}
            className="flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl text-sm font-medium transition-all shadow-sm active:scale-95 disabled:opacity-60"
            title="Refresh Requests"
          >
            <RefreshCw
              size={16}
              className={educatorRequestsLoading ? "animate-spin" : ""}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* ERROR ALERT */}
      {educatorRequestsError && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 flex items-center gap-3 text-red-700 dark:text-red-300">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{educatorRequestsError}</p>
        </div>
      )}

      {/* CONTENT TABLE */}
      {educatorRequestsLoading ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 p-16 flex flex-col items-center justify-center">
          <Loader2 size={44} className="text-indigo-600 animate-spin mb-3" />
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
            Loading educator requests...
          </p>
        </div>
      ) : filteredRequests.length > 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-900/40 border-b border-gray-100 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">S.No.</th>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Registration Date</th>
                  <th className="px-6 py-4">Current Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredRequests.map((req, index) => {
                  const registrationDate = req.createdAt
                    ? new Date(req.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "—";

                  return (
                    <motion.tr
                      key={req._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50/70 dark:hover:bg-gray-750 transition-colors"
                    >
                      {/* S.No */}
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
                        {index + 1}
                      </td>

                      {/* Photo & Name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3.5">
                          {req.photoUrl ? (
                            <img
                              src={req.photoUrl}
                              alt={req.name}
                              className="w-11 h-11 rounded-full object-cover border border-gray-200 dark:border-gray-700 shadow-sm"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                              {req.name?.slice(0, 2).toUpperCase() || "ED"}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white text-sm">
                              {req.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              Role: <span className="capitalize font-medium text-indigo-600 dark:text-indigo-400">{req.role}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                          <span className="truncate max-w-[200px]">{req.email}</span>
                        </div>
                      </td>

                      {/* Registration Date */}
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                          <span>{registrationDate}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40">
                          <Clock className="w-3 h-3" />
                          Pending Review
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openConfirmModal("approve", req)}
                            disabled={actionLoading}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium shadow-sm transition-all active:scale-95 disabled:opacity-50"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            Accept
                          </button>

                          <button
                            onClick={() => openConfirmModal("reject", req)}
                            disabled={actionLoading}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-medium shadow-sm transition-all active:scale-95 disabled:opacity-50"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700/60 p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            No pending educator applications.
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 max-w-sm mx-auto">
            All submitted educator requests have been reviewed and processed.
          </p>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      <AnimatePresence>
        {modalState.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-7 border border-gray-100 dark:border-gray-700 relative"
            >
              <div
                className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 ${
                  modalState.type === "approve"
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
                    : "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400"
                }`}
              >
                {modalState.type === "approve" ? (
                  <CheckCircle size={28} />
                ) : (
                  <AlertTriangle size={28} />
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
                {modalState.type === "approve"
                  ? "Approve Educator Application?"
                  : "Reject Educator Application?"}
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-2 leading-relaxed">
                {modalState.type === "approve" ? (
                  <>
                    Are you sure you want to approve{" "}
                    <strong className="text-gray-800 dark:text-gray-200">
                      {modalState.user?.name}
                    </strong>{" "}
                    as an Educator? They will immediately receive access to the Educator Dashboard, Course Studio, and Analytics.
                  </>
                ) : (
                  <>
                    Are you sure you want to reject{" "}
                    <strong className="text-gray-800 dark:text-gray-200">
                      {modalState.user?.name}
                    </strong>
                    's request? Their role will automatically become{" "}
                    <strong className="text-gray-800 dark:text-gray-200">student</strong>, and they will not be able to access any educator functionality.
                  </>
                )}
              </p>

              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={closeConfirmModal}
                  disabled={actionLoading}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium text-sm transition-all"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={
                    modalState.type === "approve" ? handleApprove : handleReject
                  }
                  disabled={actionLoading}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-1.5 ${
                    modalState.type === "approve"
                      ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                      : "bg-red-600 hover:bg-red-700 shadow-red-600/20"
                  } disabled:opacity-60`}
                >
                  {actionLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : modalState.type === "approve" ? (
                    "Confirm Approval"
                  ) : (
                    "Confirm Rejection"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EducatorRequests;
