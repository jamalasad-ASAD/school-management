import { useState, useMemo } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  PlusCircle,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';

export default function AccountsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Initial Mock Transactions
  const [transactions, setTransactions] = useState([
    { id: 1, title: 'Fee Payment - Rahul Sharma', type: 'Income', category: 'Tuition Fee', amount: 5000, date: '05 Sep 2026', status: 'Completed' },
    { id: 2, title: 'Teacher Salary - Anjali Mehta', type: 'Expense', category: 'Salary', amount: 25000, date: '01 Sep 2026', status: 'Completed' },
    { id: 3, title: 'Electricity Bill', type: 'Expense', category: 'Utilities', amount: 3200, date: '28 Aug 2026', status: 'Completed' },
    { id: 4, title: 'Fee Payment - Priya Singh', type: 'Income', category: 'Tuition Fee', amount: 4500, date: '25 Aug 2026', status: 'Pending' },
    { id: 5, title: 'Lab Equipment Purchase', type: 'Expense', category: 'Equipment', amount: 12000, date: '20 Aug 2026', status: 'Completed' },
  ]);

  // Modal Form State
  const [txnCategoryType, setTxnCategoryType] = useState('fee'); // 'fee', 'salary', 'bill'
  const [formData, setFormData] = useState({
    personOrItem: '',
    amount: '',
    status: 'Completed',
    notes: ''
  });

  // Calculate Stats
  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'Income' && t.status === 'Completed')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'Expense' && t.status === 'Completed')
      .reduce((sum, t) => sum + t.amount, 0);

    const netBalance = totalIncome - totalExpense;

    return { totalIncome, totalExpense, netBalance };
  }, [transactions]);

  // Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = filterType === 'All' || t.type === filterType;

      return matchesSearch && matchesType;
    });
  }, [transactions, searchQuery, filterType]);

  // Submit Handler for Add Transaction
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.personOrItem) return;

    let title = '';
    let type = 'Income';
    let category = '';

    if (txnCategoryType === 'fee') {
      title = `Fee Payment - ${formData.personOrItem}`;
      type = 'Income';
      category = 'Tuition Fee';
    } else if (txnCategoryType === 'salary') {
      title = `Salary Given - ${formData.personOrItem}`;
      type = 'Expense';
      category = 'Salary';
    } else if (txnCategoryType === 'bill') {
      title = `Bill Paid - ${formData.personOrItem}`;
      type = 'Expense';
      category = 'Utilities';
    }

    const todayDate = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    const newTxn = {
      id: Date.now(),
      title,
      type,
      category,
      amount: Number(formData.amount),
      date: todayDate,
      status: formData.status
    };

    setTransactions([newTxn, ...transactions]);
    setShowAddModal(false);
    setFormData({ personOrItem: '', amount: '', status: 'Completed', notes: '' });
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER & ACTION BUTTON */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
            <DollarSign className="text-emerald-500" size={24} />
            Accounts & Financials
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            Monitor revenue, track expenses, and view recent financial transactions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer"
          >
            <PlusCircle size={16} /> Add Transaction
          </button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Net Balance</span>
            <div className="p-2 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl">
              <CreditCard size={18} />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">
            ₹{stats.netBalance.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] font-semibold text-slate-400">Current available funds</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Total Revenue</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            +₹{stats.totalIncome.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] font-semibold text-emerald-600/80 flex items-center gap-1">
            <ArrowUpRight size={14} /> Total collected payments
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Total Expenses</span>
            <div className="p-2 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 rounded-xl">
              <TrendingDown size={18} />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400">
            -₹{stats.totalExpense.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] font-semibold text-rose-600/80 flex items-center gap-1">
            <ArrowDownRight size={14} /> Salary & Maintenance costs
          </p>
        </div>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search transaction..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-xl w-full sm:w-auto">
          <Filter size={13} className="text-slate-400" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none w-full"
          >
            <option value="All" className="dark:bg-slate-900">All Transactions</option>
            <option value="Income" className="dark:bg-slate-900">Income Only</option>
            <option value="Expense" className="dark:bg-slate-900">Expenses Only</option>
          </select>
        </div>
      </div>

      {/* TRANSACTIONS TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
            Recent Transactions
          </h3>
          <span className="text-xs font-bold text-slate-500">
            Showing {filteredTransactions.length} entries
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                <th className="p-4">Title / Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td className="p-4 font-bold text-slate-800 dark:text-white flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl ${
                        item.type === 'Income' 
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' 
                          : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400'
                      }`}>
                        {item.type === 'Income' ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                      </div>
                      <span>{item.title}</span>
                    </td>
                    <td className="p-4">
                      <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-[11px] font-bold text-slate-500">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">{item.date}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                        item.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/50 dark:border-emerald-800'
                          : 'bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-950/50 dark:border-amber-800'
                      }`}>
                        {item.status === 'Completed' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                        {item.status}
                      </span>
                    </td>
                    <td className={`p-4 text-right font-black text-sm ${
                      item.type === 'Income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {item.type === 'Income' ? '+' : '-'}₹{item.amount.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400 font-bold">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD TRANSACTION MODAL POPUP */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 rounded-xl">
                  <DollarSign size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 dark:text-white text-base">New Transaction</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Record fee, salary, or bill payment</p>
                </div>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Category Selector Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-2xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setTxnCategoryType('fee')}
                className={`py-2 rounded-xl transition-all ${
                  txnCategoryType === 'fee'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                Fee Payment
              </button>
              <button
                type="button"
                onClick={() => setTxnCategoryType('salary')}
                className={`py-2 rounded-xl transition-all ${
                  txnCategoryType === 'salary'
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                Salary Given
              </button>
              <button
                type="button"
                onClick={() => setTxnCategoryType('bill')}
                className={`py-2 rounded-xl transition-all ${
                  txnCategoryType === 'bill'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                Bill Paid
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
                  {txnCategoryType === 'fee' && 'Student Name'}
                  {txnCategoryType === 'salary' && 'Teacher / Staff Name'}
                  {txnCategoryType === 'bill' && 'Bill Particulars / Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    txnCategoryType === 'fee' ? 'e.g. Rahul Sharma' :
                    txnCategoryType === 'salary' ? 'e.g. Prof. Ramesh Kumar' : 'e.g. Electricity Bill / Internet Bill'
                  }
                  value={formData.personOrItem}
                  onChange={(e) => setFormData({ ...formData, personOrItem: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 5000"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 text-xs font-bold text-white rounded-xl shadow-md transition-all active:scale-95 ${
                    txnCategoryType === 'fee' ? 'bg-emerald-600 hover:bg-emerald-700' :
                    txnCategoryType === 'salary' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-amber-600 hover:bg-amber-700'
                  }`}
                >
                  Save Transaction
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}