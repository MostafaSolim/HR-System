'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/shared/constants';
import { useAuth } from '@/shared/hooks';
import { deleteOvertime, getOvertime } from '../api';
import { overtimeEditRoles, overtimeViewRoles, timeReviewRoles } from '../access';
import CreateOvertimeRuleForm from '../components/CreateOvertimeRuleForm';
import OvertimeRuleList from '../components/OvertimeRuleList';
import { OvertimeRule } from '../types';
import s from '../page.module.css';

export default function OvertimeRulePage() {
  const { user, isLoading } = useAuth();
  const [rules, setRules] = useState<OvertimeRule[]>();
  const [loadError, setLoadError] = useState(false);
  const [actionError, setActionError] = useState(false);
  const canView = overtimeViewRoles.some(role => user?.roles.includes(role));
  const canEdit = overtimeEditRoles.some(role => user?.roles.includes(role));
  const canViewReports = timeReviewRoles.some(role => user?.roles.includes(role));

  const load = useCallback(async () => {
    setLoadError(false);
    setActionError(false);
    try {
      setRules(await getOvertime());
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    if (canView) void load();
  }, [canView, load, user?.userid]);

  const removeRule = async (id: string) => {
    setActionError(false);
    try {
      await deleteOvertime(id);
      await load();
    } catch {
      setActionError(true);
    }
  };

  return (
    <main className={s.timeHub}>
      <Link href={ROUTES.TIME_MANAGEMENT}>Time Management</Link>
      <header className={s.timeHubHeader}>
        <h1>Overtime rules</h1>
        {canViewReports && <Link href={ROUTES.TIME_MANAGEMENT + '/reports'}>Attendance reports</Link>}
      </header>
      {isLoading && <p role="status">Loading overtime rules…</p>}
      {!isLoading && !canView && <p>Your account does not have access to overtime rules.</p>}
      {canView && (
        <>
          {loadError ? (
            <div role="alert">
              <p>Could not load overtime rules.</p>
              <button type="button" onClick={load}>Try again</button>
            </div>
          ) : rules ? (
            <>
              {actionError && <p role="alert">Could not save the change. Try again.</p>}
              <OvertimeRuleList overtimerules={rules} onDelete={removeRule} onChange={load} onError={() => setActionError(true)} canEdit={canEdit} />
              {canEdit && <CreateOvertimeRuleForm onCreated={load} />}
            </>
          ) : !isLoading && <p role="status">Loading overtime rules…</p>}
        </>
      )}
    </main>
  );
}
