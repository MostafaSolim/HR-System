"use client";

import { useEffect, useState } from "react";
import s from "../page.module.css";
import { AttendanceCorrectionRequest } from "../types";
import { deleteAttendanceCorrection, getAllAttendanceCorrections } from '../api/index';
import CreateAttendanceCorrectionForm from "../components/CreateAttendanceCorrectionForm";
import AttendanceCorrectionRequestList from "../components/AttendanceCorrectionList";
import { AttendanceCorrectionManagementForHRManager } from "../components/AttendanceCorrectionManagement";
import { useAuth } from "@/shared/hooks";
import { timeAdminRoles, timeReviewRoles } from "../access";
import AskForCorrection from "../components/AskForCorrection";

export default function AttendanceCorrectionRequestPage() {
  const [attendancecorrectionrequests, setAttendanceCorrectionRequests] = useState<AttendanceCorrectionRequest[]>([]);

  const { user } = useAuth();
  const isAuthorized = timeAdminRoles.some(role => user?.roles.includes(role));
  const canReview = timeReviewRoles.some(role => user?.roles.includes(role));

  const load = async () => {
    try {
      const data = await getAllAttendanceCorrections();
      setAttendanceCorrectionRequests(data);
    } catch (err) {
      console.error("Error fetching attendancecorrectionrequests:", err);
    }
  };


  useEffect(() => {
    if (isAuthorized) void load();
  }, [isAuthorized, user?.userid]);

  const handleDelete = async (id: string) => {
    await deleteAttendanceCorrection(id);
    load();
  };

  return (
    <div className={s.container}>
      <h1 className={s.header}>Attendance Correction Requests</h1>

      {isAuthorized ? (
        <>
          <AttendanceCorrectionRequestList attendancecorrectionrequests={attendancecorrectionrequests} onDelete={handleDelete} />
          <CreateAttendanceCorrectionForm onCreated={load} />
        </>
      ) : (
        <>
          <AskForCorrection />
        </>
      )}
      {canReview && (
        <section aria-label="Pending attendance corrections">
          <h2>Pending corrections</h2>
          <AttendanceCorrectionManagementForHRManager />
        </section>
      )}
    </div>
  );
}
