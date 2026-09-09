import { useState } from 'react';
import { UploadCloud, Loader2 } from 'lucide-react';
import { api } from '../api';

// NOTE: This file was referenced by AdminView.jsx but was missing from the
// uploaded project (would have crashed the build). Added here as a simple
// CSV-paste bulk uploader wired to the new backend.
export default function BulkStudentUpload({ setStudents }) {
  const [csvText, setCsvText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    const lines = csvText.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) return;

    setLoading(true);
    setResult(null);

    const created = [];
    const failed = [];

    for (const line of lines) {
      const [name, cls = '10-A', rollNo = '', parent = ''] = line.split(',').map((s) => s.trim());
      if (!name) continue;
      try {
        const student = await api.createStudent({
          id: `STD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          name,
          class: cls,
          rollNo,
          parent,
          attendance: 'Present',
          feesPaid: false,
        });
        created.push(student);
      } catch (err) {
        failed.push({ line, error: err.message });
      }
    }

    if (created.length > 0) {
      setStudents((prev) => [...prev, ...created]);
    }

    setResult({ createdCount: created.length, failed });
    setCsvText('');
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-100 dark:border-slate-800 p-5 shadow-sm space-y-3">
      <div>
        <h3 className="font-bold text-sm dark:text-white text-slate-800">Bulk Add Students</h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          One student per line: <code>Name, Class, RollNo, Parent</code>
        </p>
      </div>

      <textarea
        rows={5}
        value={csvText}
        onChange={(e) => setCsvText(e.target.value)}
        placeholder={'Aarav Sharma, 10-A, 01, Rajesh Sharma\nAnanya Verma, 10-A, 02, Suresh Verma'}
        className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 outline-none font-mono"
      />

      <button
        onClick={handleUpload}
        disabled={loading || !csvText.trim()}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all"
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
        <span>{loading ? 'Uploading...' : 'Upload Students'}</span>
      </button>

      {result && (
        <div className="text-xs font-semibold">
          <p className="text-emerald-600 dark:text-emerald-400">{result.createdCount} student(s) added successfully.</p>
          {result.failed.length > 0 && (
            <p className="text-rose-600 dark:text-rose-400">{result.failed.length} row(s) failed.</p>
          )}
        </div>
      )}
    </div>
  );
}
