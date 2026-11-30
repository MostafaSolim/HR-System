'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/shared/constants';
import { useAuth } from '@/shared/hooks';
import { getAllLatenessRule, getAllShifts, getAllShiftsType } from './api';
import { shiftManagementRoles, timeManagementSections, timePolicyRoles } from './access';
import SystemInit from './components/SystemInit';
import s from './page.module.css';

export default function TimeManagementPage() {
  const { user, isLoading } = useAuth();
  const [setup, setSetup] = useState<{ shiftTypesCount: number; shiftsCount: number; latenessRulesCount: number }>();
  const canSetUp = shiftManagementRoles.some(role => user?.roles.includes(role));

  const canConfigureLateness = timePolicyRoles.some(role => user?.roles.includes(role));

  useEffect(() => {
    if (!canSetUp) return;
    let active = true;
    Promise.all([getAllShiftsType(), getAllShifts(), getAllLatenessRule()])
      .then(([types, shifts, rules]) => {
        if (active) setSetup({ shiftTypesCount: types.length, shiftsCount: shifts.length, latenessRulesCount: rules.length });
      })
      .catch(error => console.error('Could not check time management setup', error));
    return () => { active = false; };
  }, [canSetUp, user?.userid]);

  return (
    <main className={s.timeHub}>
      <header className={s.timeHubHeader}>
        <h1>Time Management</h1>
        {user?.userType === 'employee' && (
          <Link href={`${ROUTES.TIME_MANAGEMENT}/EmployeeDashboard`}>My time & attendance</Link>
        )}
      </header>

      {isLoading && <p role="status">Loading Time Management…</p>}
      {!isLoading && !user && <Link href={ROUTES.LOGIN}>Sign in to access Time Management</Link>}

      <div className={s.timeHubGroups}>
        {timeManagementSections.map(({ title, actions }) => {
          const available = actions.filter(({ roles }) => roles.some(role => user?.roles.includes(role)));
          if (!available.length) return null;
          return (
            <section key={title} className={s.timeHubGroup}>
              <h2>{title}</h2>
              <ul>
                {available.map(({ path, label }) => (
                  <li key={path}>
                    <Link href={`${ROUTES.TIME_MANAGEMENT}/${path}`}>
                      {label}<span aria-hidden="true">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {canSetUp && setup && <SystemInit {...setup} canConfigureLateness={canConfigureLateness} />}
    </main>
  );
}
