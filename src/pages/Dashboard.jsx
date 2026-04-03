import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { FaArrowUp, FaArrowDown, FaWallet } from 'react-icons/fa';
import SummaryCard from '../components/SummaryCard';
import TransactionTable from '../components/TransactionTable';
import TopCategoriesChart from '../components/TopCategoriesChart';

const Dashboard = ({ transactions = [] }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
  });
  const [topCategories, setTopCategories] = useState([]);
  
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  useEffect(() => {
    const timer = setTimeout(() => {
      const income = transactions
        .filter(tx => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0);

      const expenses = transactions
        .filter(tx => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0);

      setSummary({
        totalIncome: income,
        totalExpenses: expenses,
        balance: income - expenses,
      });

      const categoryMap = {};
      transactions
        .filter(tx => tx.type === 'expense')
        .forEach(tx => {
          const cat = tx.category || 'Other';
          categoryMap[cat] = (categoryMap[cat] || 0) + tx.amount;
        });

      const categories = Object.entries(categoryMap)
        .map(([category, amount]) => ({
          category,
          amount: parseFloat(amount.toFixed(2)),
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);

      setTopCategories(categories);
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [transactions]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  if (isLoading) {

    return (
      <div className="flex flex-col justify-center items-center h-80 gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full"
        />
        <p className="text-gray-500 text-sm">Just a moment, crunching your numbers...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Welcome back 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Here's what's happening with your money today
          </p>
        </div>
        
        <div className="text-right text-xs text-gray-400">
          {transactions.length} transactions logged
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Income" 
          amount={summary.totalIncome.toFixed(2)} 
          change={5.2} 
          icon={FaArrowUp} 
          trend="up" 
          subtitle="Last 30 days"
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={summary.totalExpenses.toFixed(2)} 
          change={2.7} 
          icon={FaArrowDown} 
          trend="down" 
          subtitle="Last 30 days"
        />
        <SummaryCard 
          title="Current Balance" 
          amount={summary.balance.toFixed(2)} 
          change={3.8} 
          icon={FaWallet} 
          trend={summary.balance >= 0 ? 'up' : 'down'} 
          subtitle="What's left to spend"
        />
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-indigo-500">🕒</span> Recent Activity
            </h2>
            {recentTransactions.length > 0 && (
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                Last 5
              </span>
            )}
          </div>
          <div className="p-4">
            {recentTransactions.length > 0 ? (
              <TransactionTable 
                transactions={recentTransactions} 
                showCategory={true} 
                compact={true}
              />
            ) : (
              <div className="text-center py-10 text-gray-400">
                <span className="text-3xl block mb-2">📭</span>
                <p className="text-sm">No transactions yet.</p>
                <p className="text-xs">Add your first transaction to see it here.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-indigo-500">📊</span> Top Spending Categories
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">Where your money goes most</p>
          </div>
          <div className="p-4">
            {topCategories.length > 0 ? (
              <TopCategoriesChart data={topCategories} />
            ) : (
              <div className="text-center py-10 text-gray-400">
                <span className="text-3xl block mb-2">🍃</span>
                <p className="text-sm">No expense data yet.</p>
                <p className="text-xs">Add expenses to see your spending patterns.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {summary.balance > 0 && summary.totalExpenses > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-gray-400 pt-4 border-t border-gray-100"
        >
          💡 Tip: You're saving {((summary.balance / summary.totalIncome) * 100).toFixed(0)}% of your income. Keep it up!
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;