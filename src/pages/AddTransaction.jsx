import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import TransactionForm from "../components/TransactionForm";

const AddTransaction = ({ onAddTransaction }) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (transaction) => {
    if (!transaction) return;

    setIsSubmitting(true);
    setError("");
    setShowSuccess(false);

    try {
      await onAddTransaction(transaction);
      setShowSuccess(true);
     
      setTimeout(() => navigate("/"), 600);
    } catch (err) {
      console.error("Add transaction failed:", err);
      setError("Something went wrong. Mind trying again?");
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  const cardVariants = {
    hidden: { scale: 0.98, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { delay: 0.1, type: "spring", stiffness: 400, damping: 25 } }
  };

  const errorVariants = {
    hidden: { opacity: 0, x: -20, height: 0 },
    visible: { opacity: 1, x: 0, height: "auto", transition: { duration: 0.2 } },
    exit: { opacity: 0, x: 20, height: 0, transition: { duration: 0.15 } }
  };

  const successVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -10 }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
          >
            ✍️ Add a transaction
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm mt-1"
          >
            Fill in the details — we'll take care of the rest.
          </motion.p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02, x: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors duration-200 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-full"
        >
          <span className="text-base">←</span>
          <span>Go back</span>
        </motion.button>
      </div>

      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sm:p-7 transition-shadow duration-300 hover:shadow-lg"
      >
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              variants={errorVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mb-6 flex items-start gap-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200"
            >
              <span className="text-rose-500 text-lg">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-rose-800">Oops, hold on</p>
                <p className="text-sm text-rose-700">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
    
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              key="success"
              variants={successVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mb-6 flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"
            >
              <span className="text-emerald-500 text-lg">✅</span>
              <div>
                <p className="text-sm font-semibold text-emerald-800">All set!</p>
                <p className="text-sm text-emerald-700">Transaction saved. Redirecting you...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <TransactionForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />

        <AnimatePresence>
          {isSubmitting && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500"
            >
              <svg
                className="w-4 h-4 animate-spin text-indigo-500"
                fill="none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>Saving your entry... one moment</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default AddTransaction;