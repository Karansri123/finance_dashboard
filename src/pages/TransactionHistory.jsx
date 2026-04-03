import React, { useState, useMemo } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSearch,
  FaSortAmountDown,
  FaSortAmountUp,
  FaFilter,
  FaCalendarAlt,
  FaTag,
  FaMoneyBillWave,
} from "react-icons/fa";

const TransactionHistory = ({ transactions = [] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "date",
    direction: "desc",
  });
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    startDate: "",
    endDate: "",
  });
  const [showFilters, setShowFilters] = useState(true);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (tx) =>
          (tx.title || "").toLowerCase().includes(term) ||
          (tx.category || "").toLowerCase().includes(term) ||
          tx.amount?.toString().includes(term),
      );
    }

    if (filters.type !== "all")
      result = result.filter((tx) => tx.type === filters.type);
    if (filters.category !== "all")
      result = result.filter((tx) => tx.category === filters.category);
    if (filters.startDate)
      result = result.filter(
        (tx) => new Date(tx.date) >= new Date(filters.startDate),
      );
    if (filters.endDate)
      result = result.filter(
        (tx) => new Date(tx.date) <= new Date(filters.endDate),
      );

    if (sortConfig.key) {
      result.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];
        if (sortConfig.key === "date") {
          aVal = new Date(aVal);
          bVal = new Date(bVal);
        }
        if (typeof aVal === "string") {
          return sortConfig.direction === "asc"
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      });
    }
    return result;
  }, [transactions, searchTerm, filters, sortConfig]);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc")
      direction = "desc";
    setSortConfig({ key, direction });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const categories = [...new Set(transactions.map((tx) => tx.category))].filter(
    Boolean,
  );

  const totalIncome = filteredTransactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => sum + tx.amount, 0);
  const totalExpense = filteredTransactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6"
    >
      {/* Header with title and search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Transaction History
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track, search, and organize your money moves
          </p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              showFilters
                ? "bg-indigo-100 text-indigo-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <FaFilter className="text-xs" />
            {showFilters ? "Hide filters" : "Show filters"}
          </motion.button>
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search anything..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition-shadow"
            />
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <FaMoneyBillWave />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Total Income
            </p>
            <p className="text-xl font-semibold text-green-600">
              +₹{totalIncome.toLocaleString()}
            </p>
          </div>
        </motion.div>
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
            <FaMoneyBillWave />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Total Expenses
            </p>
            <p className="text-xl font-semibold text-red-600">
              -₹{totalExpense.toLocaleString()}
            </p>
          </div>
        </motion.div>
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-3"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${balance >= 0 ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600"}`}
          >
            <FaMoneyBillWave />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Net Balance
            </p>
            <p
              className={`text-xl font-semibold ${balance >= 0 ? "text-blue-600" : "text-orange-600"}`}
            >
              ₹{balance.toLocaleString()}
            </p>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-4">
                <FaFilter className="text-indigo-500" /> Refine your view
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-300 focus:border-transparent outline-none transition"
                >
                  <option value="all">All types</option>
                  <option value="income">Income 💰</option>
                  <option value="expense">Expense 💸</option>
                </select>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-300 focus:border-transparent outline-none transition"
                >
                  <option value="all">All categories</option>
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleFilterChange}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:border-transparent outline-none"
                  />
                </div>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    min={filters.startDate}
                    onChange={handleFilterChange}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/80">
              <tr>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer select-none hover:text-indigo-600 transition-colors"
                  onClick={() => handleSort("title")}
                >
                  <div className="flex items-center gap-1">
                    <FaTag className="text-xs" /> Description
                    {sortConfig.key === "title" &&
                      (sortConfig.direction === "asc" ? (
                        <FaSortAmountUp className="ml-1" />
                      ) : (
                        <FaSortAmountDown className="ml-1" />
                      ))}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer select-none hover:text-indigo-600 transition-colors"
                  onClick={() => handleSort("date")}
                >
                  <div className="flex items-center gap-1">
                    <FaCalendarAlt className="text-xs" /> Date
                    {sortConfig.key === "date" &&
                      (sortConfig.direction === "asc" ? (
                        <FaSortAmountUp className="ml-1" />
                      ) : (
                        <FaSortAmountDown className="ml-1" />
                      ))}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer select-none hover:text-indigo-600 transition-colors"
                  onClick={() => handleSort("category")}
                >
                  <div className="flex items-center gap-1">
                    <FaTag className="text-xs" /> Category
                    {sortConfig.key === "category" &&
                      (sortConfig.direction === "asc" ? (
                        <FaSortAmountUp className="ml-1" />
                      ) : (
                        <FaSortAmountDown className="ml-1" />
                      ))}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer select-none hover:text-indigo-600 transition-colors"
                  onClick={() => handleSort("amount")}
                >
                  <div className="flex items-center justify-end gap-1">
                    <FaMoneyBillWave className="text-xs" /> Amount
                    {sortConfig.key === "amount" &&
                      (sortConfig.direction === "asc" ? (
                        <FaSortAmountUp className="ml-1" />
                      ) : (
                        <FaSortAmountDown className="ml-1" />
                      ))}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence mode="wait">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx, idx) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: idx * 0.03, duration: 0.2 }}
                      whileHover={{
                        backgroundColor: "rgba(99, 102, 241, 0.04)",
                      }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                        {tx.title || "Untitled"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {formatDate(tx.date)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {tx.category || "Uncategorized"}
                        </span>
                      </td>

                      <td
                        className={`px-6 py-4 text-right text-sm font-semibold ${tx.type === "income" ? "text-green-600" : "text-red-600"}`}
                      >
                        {tx.type === "income" ? "+" : "−"} ₹
                        {tx.amount?.toLocaleString()}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan="4" className="text-center py-12 text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-4xl">🔍</span>
                        <p>No transactions match your filters</p>
                        <button
                          onClick={() => {
                            setSearchTerm("");
                            setFilters({
                              type: "all",
                              category: "all",
                              startDate: "",
                              endDate: "",
                            });
                          }}
                          className="text-sm text-indigo-500 hover:underline"
                        >
                          Clear all filters
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionHistory;
