import { useState } from 'react';
import jsPDF from 'jspdf';

export default function ParentView({ 
  activeTab,
  messages = [], 
  newMessage, 
  setNewMessage, 
  handleSendMessage, 
  showPayFeeModal,
  setShowPayFeeModal 
}) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [upiId, setUpiId] = useState('');

  // Student & Fee Data
  const studentInfo = {
    name: 'Aarav Sharma',
    class: '10 - A',
    rollNo: '01',
    parentName: 'Asad Jamal'
  };

  const attendance = { totalDays: 120, presentDays: 110, percentage: 91.6 };
  
  const grades = [
    { subject: 'Mathematics', score: '88%', grade: 'A' },
    { subject: 'Science', score: '92%', grade: 'A+' },
    { subject: 'English', score: '85%', grade: 'A' },
  ];

  const notices = [
    { id: 1, title: 'Parent-Teacher Meeting', date: '15 Sep 2026', desc: 'Timing: 9:00 AM to 12:00 PM.' },
    { id: 2, title: 'Sports Day Registration', date: '20 Sep 2026', desc: 'Register before 18th Sept.' },
  ];

  const assignments = [
    { id: 1, title: 'Maths Chapter 4 Exercises', subject: 'Mathematics', dueDate: '10 Sep 2026' },
    { id: 2, title: 'Science Lab Report', subject: 'Science', dueDate: '12 Sep 2026' },
  ];

  const [feeDetails, setFeeDetails] = useState({
    dueDate: '15 Sep 2026',
    status: 'Pending',
    breakup: [
      { name: 'Tuition Fee (Q3)', amount: 10000 },
      { name: 'Computer & Lab Charges', amount: 2500 },
      { name: 'Library & Annual Charges', amount: 1500 },
    ],
    history: [
      { id: 'REC-2026-02', term: 'Quarter 2 Fee', amount: 14000, date: '10 Jun 2026', status: 'Paid', paymentMode: 'UPI' },
      { id: 'REC-2026-01', term: 'Quarter 1 Fee', amount: 14000, date: '05 Apr 2026', status: 'Paid', paymentMode: 'Net Banking' },
    ]
  });

  const totalFeeAmount = feeDetails.breakup.reduce((sum, item) => sum + item.amount, 0);

  // PDF Receipt Generator Function
  const generateReceiptPDF = (receipt) => {
    const doc = new jsPDF();

    doc.setFillColor(16, 185, 129);
    doc.rect(0, 0, 210, 30, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('SCHOOL FEE PAYMENT RECEIPT', 15, 20);

    doc.setTextColor(50, 50, 50);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    doc.text(`Receipt No: ${receipt.id}`, 15, 42);
    doc.text(`Payment Date: ${receipt.date}`, 150, 42);
    
    doc.line(15, 46, 195, 46);

    doc.setFont('helvetica', 'bold');
    doc.text('Student Information', 15, 55);
    doc.setFont('helvetica', 'normal');
    doc.text(`Student Name: ${studentInfo.name}`, 15, 63);
    doc.text(`Class & Sec: ${studentInfo.class}`, 15, 70);
    doc.text(`Parent Name: ${studentInfo.parentName}`, 120, 63);
    doc.text(`Status: ${receipt.status}`, 120, 70);

    doc.setFillColor(245, 247, 250);
    doc.rect(15, 80, 180, 10, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('Description', 20, 86.5);
    doc.text('Payment Mode', 110, 86.5);
    doc.text('Amount (INR)', 160, 86.5);

    doc.setFont('helvetica', 'normal');
    doc.text(receipt.term, 20, 100);
    doc.text(receipt.paymentMode, 110, 100);
    doc.text(`Rs. ${receipt.amount.toLocaleString('en-IN')}`, 160, 100);

    doc.line(15, 110, 195, 110);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Total Paid:', 110, 120);
    doc.setTextColor(16, 185, 129);
    doc.text(`Rs. ${receipt.amount.toLocaleString('en-IN')}`, 160, 120);

    doc.setTextColor(150, 150, 150);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.text('This is a computer-generated receipt and does not require a physical signature.', 15, 140);

    doc.save(`${receipt.id}_${studentInfo.name.replace(/\s+/g, '_')}.pdf`);
  };

  // Payment Submission Handler
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);

      const newReceipt = {
        id: `REC-2026-03`,
        term: 'Quarter 3 Fee',
        amount: totalFeeAmount,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'Paid',
        paymentMode: paymentMethod.toUpperCase()
      };

      setFeeDetails(prev => ({
        ...prev,
        history: [newReceipt, ...prev.history]
      }));
    }, 2000);
  };

  const closeModal = () => {
    setShowPayFeeModal(false);
    setPaymentSuccess(false);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-base font-bold text-slate-800 dark:text-white">Parent Access Portal</h2>
          <p className="text-xs text-slate-400">Student: {studentInfo.name} (Class {studentInfo.class})</p>
        </div>
        <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl text-xs border border-emerald-200 dark:border-emerald-800">
          Academic Session 2026-27
        </span>
      </div>

      {/* ACADEMICS & ATTENDANCE */}
      {(activeTab === 'academics' || activeTab === 'overview') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm">Attendance Summary</h3>
              <span className="text-xs font-bold text-emerald-500">{attendance.percentage}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${attendance.percentage}%` }}></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500 pt-1">
              <span>Present: <b>{attendance.presentDays} days</b></span>
              <span>Total: <b>{attendance.totalDays} days</b></span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm">Recent Exam Performance</h3>
            <div className="space-y-2">
              {grades.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <span>{item.subject}</span>
                  <div className="flex gap-2 font-bold">
                    <span>{item.score}</span>
                    <span className="text-emerald-600">({item.grade})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ASSIGNMENTS & NOTICES */}
      {(activeTab === 'notices' || activeTab === 'overview') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm">Pending Homework</h3>
            <div className="space-y-2">
              {assignments.map(item => (
                <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="text-[10px] text-slate-400">{item.subject}</p>
                  </div>
                  <span className="text-[10px] bg-amber-100 dark:bg-amber-900/30 text-amber-600 px-2 py-1 rounded-lg">Due {item.dueDate}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm">Notice Board</h3>
            <div className="space-y-2">
              {notices.map(notice => (
                <div key={notice.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-xs">{notice.title}</p>
                    <span className="text-[10px] text-slate-400">{notice.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{notice.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED FEE TAB */}
      {activeTab === 'feepay' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-sm">Fee Statement & Payment Portal</h3>
              <p className="text-[11px] text-slate-400">Quarter 3 Fee Summary & Downloadable Receipts</p>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-200 dark:border-amber-800 rounded-lg">
              Due Date: {feeDetails.dueDate}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {feeDetails.breakup.map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-300 font-medium">{item.name}</span>
                <b className="text-slate-800 dark:text-white">₹{item.amount.toLocaleString('en-IN')}</b>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Total Outstanding Amount</span>
              <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">₹{totalFeeAmount.toLocaleString('en-IN')}</p>
            </div>
            <button 
              onClick={() => setShowPayFeeModal(true)} 
              className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-emerald-600/20"
            >
              Proceed to Pay ₹{totalFeeAmount.toLocaleString('en-IN')}
            </button>
          </div>

          {/* Payment History */}
          <div className="pt-2">
            <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">Previous Payment History</h4>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border rounded-xl overflow-hidden border-slate-200 dark:border-slate-800 text-xs">
              {feeDetails.history.map((rec) => (
                <div key={rec.id} className="p-3 bg-slate-50/50 dark:bg-slate-800/30 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{rec.term}</p>
                    <p className="text-[10px] text-slate-400">Paid on: {rec.date} • ID: {rec.id}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-700 dark:text-slate-200">₹{rec.amount.toLocaleString('en-IN')}</span>
                    <button 
                      onClick={() => generateReceiptPDF(rec)}
                      className="px-3 py-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold rounded-lg transition-all"
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TEACHER MESSAGES */}
      {(activeTab === 'messages' || activeTab === 'overview') && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <h3 className="font-bold text-sm">Teacher Chat Room</h3>
          <div className="h-48 overflow-y-auto space-y-2 p-2 border rounded-xl dark:border-slate-800">
            {messages.map(msg => (
              <div key={msg.id} className={`p-2 rounded-xl text-xs max-w-xs ${msg.type === 'sent' ? 'bg-emerald-600 text-white ml-auto' : 'bg-slate-100 dark:bg-slate-800'}`}>
                <p className="font-bold text-[10px]">{msg.sender}</p>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input 
              type="text" 
              placeholder="Ask teacher a question..." 
              value={newMessage} 
              onChange={e => setNewMessage(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none" 
            />
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all">Send</button>
          </form>
        </div>
      )}

      {/* PAYMENT GATEWAY MODAL */}
      {showPayFeeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl space-y-0">
            
            {/* Modal Header */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b dark:border-slate-800 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-slate-800 dark:text-white">School Fee Payment</h3>
                <p className="text-[10px] text-slate-400">Quarter 3 Fee • {studentInfo.name}</p>
              </div>
              <button 
                onClick={closeModal} 
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              {!paymentSuccess ? (
                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  
                  {/* Amount Display */}
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Amount Payable</span>
                    <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">₹{totalFeeAmount.toLocaleString('en-IN')}</p>
                  </div>

                  {/* Payment Mode Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Select Payment Method</label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[
                        { id: 'upi', label: 'UPI / QR' },
                        { id: 'card', label: 'Card' },
                        { id: 'netbanking', label: 'Net Banking' }
                      ].map(mode => (
                        <button
                          type="button"
                          key={mode.id}
                          onClick={() => setPaymentMethod(mode.id)}
                          className={`p-2 rounded-xl border font-semibold text-[11px] transition-all ${
                            paymentMethod === mode.id 
                              ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' 
                              : 'border-slate-200 dark:border-slate-800 text-slate-500'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Input based on Mode */}
                  {paymentMethod === 'upi' && (
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium text-slate-500">Enter VPA / UPI ID</label>
                      <input 
                        type="text" 
                        required
                        placeholder="example@upi" 
                        value={upiId}
                        onChange={e => setUpiId(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-emerald-500"
                      />
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-2 text-xs">
                      <input 
                        type="text" 
                        required
                        placeholder="Card Number" 
                        maxLength={16}
                        className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          required
                          placeholder="MM/YY" 
                          className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                        />
                        <input 
                          type="password" 
                          required
                          placeholder="CVV" 
                          maxLength={3}
                          className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <select className="w-full px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none">
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                    </select>
                  )}

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isProcessing}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all flex justify-center items-center gap-2 shadow-lg shadow-emerald-600/20 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <span>Processing Payment...</span>
                    ) : (
                      <span>Pay ₹{totalFeeAmount.toLocaleString('en-IN')} Securely</span>
                    )}
                  </button>

                </form>
              ) : (
                /* Payment Success View */
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-800 dark:text-white">Payment Successful!</h4>
                    <p className="text-xs text-slate-400">Receipt ID: REC-2026-03</p>
                  </div>
                  <div className="pt-2 flex gap-2">
                    <button 
                      onClick={() => generateReceiptPDF(feeDetails.history[0])}
                      className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all"
                    >
                      Download Receipt PDF
                    </button>
                    <button 
                      onClick={closeModal}
                      className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-xs"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}