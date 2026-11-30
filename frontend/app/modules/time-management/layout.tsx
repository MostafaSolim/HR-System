'use client';

import { usePathname } from 'next/navigation';
import { ROUTES } from '@/shared/constants';
import { RoleGuard } from './components/RoleGuard';
import { getTimeManagementRouteRoles } from './access';

export default function TimeManagementLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    if (pathname === ROUTES.TIME_MANAGEMENT || pathname === `${ROUTES.TIME_MANAGEMENT}/EmployeeDashboard`) {
        return <>{children}</>;
    }

    const path = pathname.slice(ROUTES.TIME_MANAGEMENT.length + 1);
    return <RoleGuard allowedRoles={getTimeManagementRouteRoles(path)}>{children}</RoleGuard>;
}
