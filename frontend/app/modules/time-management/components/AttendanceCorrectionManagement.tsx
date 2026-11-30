'use client';

import { useEffect, useState } from 'react';
import {
  getPendingCorrectionsForManager,
  approveAttendanceCorrection,
  rejectAttendanceCorrection,
} from '../api';
import { AttendanceCorrectionReview } from '../types';
import s from '../page.module.css';

export function AttendanceCorrectionManagementForHRManager() {
  const [pendingCorrections, setPendingCorrections] =
    useState<AttendanceCorrectionReview[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [error, setError] = useState('');

  useEffect(() => {
    getPendingCorrectionsForManager()
      .then(setPendingCorrections)
      .catch(() => setError('Could not load pending corrections. Reload to try again.'))
      .finally(() => setIsLoaded(true));
  }, []);

  const approve = async (id: string) => {
    await review(id, approveAttendanceCorrection);
  };

  const reject = async (id: string) => {
    await review(id, rejectAttendanceCorrection);
  };

  const review = async (id: string, submit: (id: string) => Promise<unknown>) => {
    setError('');
    try {
      await submit(id);
      setPendingCorrections((prev) => prev.filter((r) => r.id !== id));
    } catch {
      setError('Could not save the decision. Try again.');
    }
  };

  if (error && !pendingCorrections.length) return <p role="alert">{error}</p>;
  if (!isLoaded) return <p role="status">Loading corrections…</p>;
  if (!pendingCorrections.length) return <p>No pending attendance corrections.</p>;

  return (
    <div className={s.attendancerecordContainer}>
      {error && <p role="alert">{error}</p>}
      {pendingCorrections.map((r) => (
        <div key={r.id} className={s.Card}>
          <h4>{r.employeeName} ({r.employeeNumber})</h4>

          <p>Employee ID: {r.employeeId}</p>
          <p>Total Minutes: {r.totalWorkMinutes}</p>
          <p>Missed Punch: {r.hasMissedPunch ? 'Yes' : 'No'}</p>

          {r.reason && <p>Reason: {r.reason}</p>}

          <div className={s.punchList}>
            {r.punches.map((p, i) => (
              <div key={i}>
                {p.type} — {new Date(p.time).toLocaleString()}
              </div>
            ))}
          </div>

          <div className={s.actions}>
            <button onClick={() => approve(r.id)}>Approve</button>
            <button onClick={() => reject(r.id)}>Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}
