"use client";

import { useState, useEffect } from "react";
import { TimeException } from "../types";
import { getAllTimeExceptions, approveTimeException, rejectTimeException } from "../api/time-managementApiNoToken";
import s from "../page.module.css";

interface TimeExceptionApprovalProps {
    onRefresh?: () => void;
}

export default function TimeExceptionApproval({ onRefresh }: TimeExceptionApprovalProps) {
    const [exceptions, setExceptions] = useState<TimeException[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [rejectReason, setRejectReason] = useState<{ [key: string]: string }>({});
    const [showRejectInput, setShowRejectInput] = useState<string | null>(null);

    const fetchExceptions = async () => {
        try {
            setLoading(true);
            const data = await getAllTimeExceptions();
            // Filter to show only pending/open exceptions
            const pendingExceptions = data.filter(
                (e) => e.status === "OPEN" || e.status === "PENDING"
            );
            setExceptions(pendingExceptions);
            setError(null);
        } catch (err) {
            setError("Failed to load time exceptions");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExceptions();
    }, []);

    const handleApprove = async (id: string) => {
        try {
            await approveTimeException(id);
            await fetchExceptions();
            onRefresh?.();
        } catch (err) {
            console.error("Failed to approve:", err);
            setError("Failed to approve time exception");
        }
    };

    const handleReject = async (id: string) => {
        try {
            await rejectTimeException(id, rejectReason[id]);
            setShowRejectInput(null);
            setRejectReason((prev) => ({ ...prev, [id]: "" }));
            await fetchExceptions();
            onRefresh?.();
        } catch (err) {
            console.error("Failed to reject:", err);
            setError("Failed to reject time exception");
        }
    };

    const getTypeLabel = (type: string) => {
        const labels: { [key: string]: string } = {
            MISSED_PUNCH: "Missed Punch",
            LATE: "Late Arrival",
            EARLY_LEAVE: "Early Leave",
            SHORT_TIME: "Short Time",
            OVERTIME_REQUEST: "Overtime Request",
            MANUAL_ADJUSTMENT: "Manual Adjustment",
        };
        return labels[type] || type;
    };

    const getStatusBadgeClass = (status: string) => {
        return status === "OPEN" ? s.statusBadgeOpen : s.statusBadgePending;
    };

    if (loading) return <p>Loading time exceptions...</p>;
    if (error) return <p className={s.error}>{error}</p>;
    if (!exceptions.length) return <p>No pending time exceptions to review.</p>;

    return (
        <div className={s.approvalContainer}>
            <h3 className={s.sectionTitle}>Time Exception Approval</h3>
            <p className={s.sectionDescription}>
                Review and approve/reject time-related requests including overtime, corrections, and permissions.
            </p>

            <div className={s.cardContainer}>
                {exceptions.map((exception) => (
                    <div key={exception.id} className={s.Card}>
                        <div className={s.cardHeader}>
                            <span className={`${s.badge} ${getStatusBadgeClass(exception.status)}`}>
                                {exception.status}
                            </span>
                            <span className={s.typeLabel}>{getTypeLabel(exception.type)}</span>
                        </div>

                        <div className={s.cardBody}>
                            <p className={s.description}>
                                <strong>Employee ID:</strong> {exception.employeeId}
                            </p>
                            {exception.reason && (
                                <p className={s.description}>
                                    <strong>Reason:</strong> {exception.reason}
                                </p>
                            )}
                            <p className={s.description}>
                                <strong>Assigned To:</strong> {exception.assignedTo}
                            </p>
                        </div>

                        <div className={s.cardActions}>
                            <button
                                className={`${s.button} ${s.approveButton}`}
                                onClick={() => handleApprove(exception.id)}
                            >
                                ✓ Approve
                            </button>

                            {showRejectInput === exception.id ? (
                                <div className={s.rejectInputContainer}>
                                    <input
                                        type="text"
                                        placeholder="Rejection reason (optional)"
                                        value={rejectReason[exception.id] || ""}
                                        onChange={(e) =>
                                            setRejectReason((prev) => ({
                                                ...prev,
                                                [exception.id]: e.target.value,
                                            }))
                                        }
                                        className={s.input}
                                    />
                                    <button
                                        className={`${s.button} ${s.rejectButton}`}
                                        onClick={() => handleReject(exception.id)}
                                    >
                                        Confirm Reject
                                    </button>
                                    <button
                                        className={s.button}
                                        onClick={() => setShowRejectInput(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className={`${s.button} ${s.rejectButton}`}
                                    onClick={() => setShowRejectInput(exception.id)}
                                >
                                    ✗ Reject
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
