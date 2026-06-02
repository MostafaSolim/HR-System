"use client";

import { useState, useEffect } from "react";
import { getRepeatedLatenessReport, RepeatedLatenessItem } from "../api/time-managementApiNoToken";
import s from "../page.module.css";

export default function RepeatedLatenessTracker() {
    const [report, setReport] = useState<RepeatedLatenessItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const data = await getRepeatedLatenessReport();
            setReport(data);
            setError(null);
        } catch (err) {
            setError("Failed to load repeated lateness report");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReport();
    }, []);

    if (loading) return <p>Loading lateness report...</p>;
    if (error) return <p className={s.error}>{error}</p>;

    return (
        <div className={s.approvalContainer}>
            <h3 className={s.sectionTitle}>Repeated Lateness Tracker</h3>
            <p className={s.sectionDescription}>
                Employees flagged for repeated lateness (3+ instances in the last 30 days) for disciplinary tracking.
            </p>

            {!report.length ? (
                <div className={s.emptyState}>
                    <p>✓ No employees with repeated lateness issues.</p>
                </div>
            ) : (
                <div className={s.cardContainer}>
                    {report.map((item) => (
                        <div key={item.employeeId} className={`${s.Card} ${s.warningCard}`}>
                            <div className={s.cardHeader}>
                                <span className={`${s.badge} ${s.warningBadge}`}>
                                    ⚠ Repeated Offender
                                </span>
                            </div>

                            <div className={s.cardBody}>
                                <p className={s.description}>
                                    <strong>Employee ID:</strong> {item.employeeId}
                                </p>
                                <p className={s.description}>
                                    <strong>Late Instances (30 days):</strong>{" "}
                                    <span className={s.lateCount}>{item.lateCount}</span>
                                </p>
                                {item.lateDates.length > 0 && (
                                    <div className={s.datesList}>
                                        <strong>Late Dates:</strong>
                                        <ul>
                                            {item.lateDates.map((date, idx) => (
                                                <li key={idx}>
                                                    {new Date(date).toLocaleDateString()}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            <div className={s.cardActions}>
                                <span className={s.disciplinaryNote}>
                                    Requires disciplinary review
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className={s.refreshContainer}>
                <button className={s.button} onClick={fetchReport}>
                    ↻ Refresh Report
                </button>
            </div>
        </div>
    );
}
