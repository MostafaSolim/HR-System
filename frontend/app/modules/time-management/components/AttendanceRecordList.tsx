import type { EmployeeProfile } from "../../hr/api/hrApi";
import type { AttendanceRecord } from "../types";
import s from "../page.module.css";

interface AttendanceRecordListProps {
  attendancerecords: AttendanceRecord[];
  employees: EmployeeProfile[];
  onDelete: (id: string) => Promise<void>;
}

export default function AttendanceRecordList({
  attendancerecords,
  employees,
  onDelete,
}: AttendanceRecordListProps) {
  if (!attendancerecords.length) return <p>No attendance records found.</p>;

  const employeeNames = new Map(employees.map(employee => [employee._id, employee.fullName]));

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this attendance record?")) return;

    try {
      await onDelete(id);
    } catch {
      window.alert("Failed to delete the attendance record.");
    }
  };

  return (
    <div>
      {attendancerecords.map(record => (
        <div key={record.id} className={s.Card}>
          <h3>{employeeNames.get(record.employeeId) || record.employeeId}</h3>
          <p>Work minutes: {record.totalWorkMinutes}</p>
          {record.hasMissedPunch && <p>Missed punch</p>}
          {record.finalisedForPayroll && <p>Finalised for payroll</p>}
          <button type="button" className={s.button} onClick={() => handleDelete(record.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
