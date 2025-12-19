"use client";

import { useState, useEffect } from "react";
import {
    getPendingCorrectionsForManager,
    getAllTimeExceptions,
    escalatePendingRequests
} from "../api/time-managementApiNoToken";
import s from "../page.module.css";

interface PendingItem {
    id: string;
    type: "correction" | "exception";
    employeeId: string;
    status: string;
    reason?: string;
}

export default function EscalationDashboard() {
    const [pendingItems, setPendingItems] = useState<PendingItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [escalating, setEscalating] = useState(false);

    // Calculate days until end of month (typical payroll cut-off)
    const getDaysUntilCutoff = () => {
        const now = new Date();
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        const diffTime = endOfMonth.getTime() - now.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const fetchPendingItems = async () => {
        try {
            setLoading(true);

            // Fetch pending corrections
            const corrections = await getPendingCorrectionsForManager();
            const pendingCorrections: PendingItem[] = corrections.map((c: any) => ({
                id: c.id,
                type: "correction" as const,
                employeeId: c.employeeId,
                status: c.status,
                reason: c.reason,
            }));

            // Fetch pending time exceptions
            const exceptions = await getAllTimeExceptions();
            const pendingExceptions: PendingItem[] = exceptions
                .filter((e) => e.status === "OPEN" || e.status === "PENDING")
                .map((e) => ({
                    id: e.id,
                    type: "exception" as const,
                    employeeId: e.employeeId,
                    status: e.status,
                    reason: e.reason,
                }));

            setPendingItems([...pendingCorrections, ...pendingExceptions]);
            setError(null);
        } catch (err) {
            setError("Failed to load pending items");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingItems();
    }, []);

    const handleEscalate = async () => {
        try {
            setEscalating(true);
            await escalatePendingRequests();
            await fetchPendingItems();
            alert("Escalation process initiated successfully!");
        } catch (err) {
            console.error("Escalation failed:", err);
            setError("Failed to escalate pending requests");
        } finally {
            setEscalating(false);
        }
    };

    const daysUntilCutoff = getDaysUntilCutoff();
    const isUrgent = daysUntilCutoff <= 5;

    if (loading) return <p>Loading escalation dashboard...</p>;
    if (error) return <p className={s.error}>{error}</p>;

    return (
        <div className={s.approvalContainer}>
            <h3 className={s.sectionTitle}>Escalation Dashboard</h3>
            <p className={s.sectionDescription}>
                Pending requests that need action before payroll cut-off date.
            </p>

            {/* Payroll Cut-off Warning */}
            <div className={`${s.cutoffWarning} ${isUrgent ? s.urgent : ""}`}>
                <span className={s.cutoffIcon}>{isUrgent ? "⚠" : "📅"}</span>
                <div>
                    <strong>Days until payroll cut-off:</strong>{" "}
                    <span className={s.cutoffDays}>{daysUntilCutoff}</span>
                    {isUrgent && (
                        <p className={s.urgentText}>
                            Action required! Pending items must be resolved before payroll processing.
                        </p>
                    )}
                </div>
            </div>

            {/* Summary Stats */}
            <div className={s.statsContainer}>
                <div className={s.statCard}>
                    <span className={s.statNumber}>{pendingItems.length}</span>
                    <span className={s.statLabel}>Total Pending</span>
                </div>
                <div className={s.statCard}>
                    <span className={s.statNumber}>
                        {pendingItems.filter((i) => i.type === "correction").length}
                    </span>
                    <span className={s.statLabel}>Corrections</span>
                </div>
                <div className={s.statCard}>
                    <span className={s.statNumber}>
                        {pendingItems.filter((i) => i.type === "exception").length}
                    </span>
                    <span className={s.statLabel}>Exceptions</span>
                </div>
            </div>

            {/* Pending Items List */}
            {!pendingItems.length ? (
                <div className={s.emptyState}>
                    <p>✓ All requests have been processed. No pending items.</p>
                </div>
            ) : (
                <div className={s.pendingList}>
                    <table className={s.table}>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Employee ID</th>
                                <th>Status</th>
                                <th>Reason</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingItems.map((item) => (
                                <tr key={`${item.type}-${item.id}`}>
                                    <td>
                                        <span className={`${s.typeBadge} ${s[`type-${item.type}`]}`}>
                                            {item.type === "correction" ? "📝 Correction" : "⏰ Exception"}
                                        </span>
                                    </td>
                                    <td>{item.employeeId}</td>
                                    <td>
                                        <span className={s.statusBadge}>{item.status}</span>
                                    </td>
                                    <td>{item.reason || "-"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Action Buttons */}
            <div className={s.actionButtons}>
                <button className={s.button} onClick={fetchPendingItems}>
                    ↻ Refresh
                </button>
                {isUrgent && pendingItems.length > 0 && (
                    <button
                        className={`${s.button} ${s.escalateButton}`}
                        onClick={handleEscalate}
                        disabled={escalating}
                    >
                        {escalating ? "Escalating..." : "⚡ Escalate All Pending"}
                    </button>
                )}
            </div>
        </div>
    );
}
