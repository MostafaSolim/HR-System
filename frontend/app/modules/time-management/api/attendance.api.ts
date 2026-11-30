import axios from 'axios';
import { AttendanceRecord, Punch, UpdateAttendanceRecordDto, CreateAttendanceRecordDto, PunchType } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

// ============================================================
// Yalla bina
// ============================================================

export async function clockInOrOut(type: PunchType) {
  await axios.post(`${BASE_URL}/attendance/me/punch`, { type }, { withCredentials: true });
}

export const getAttendanceRecord = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/attendance/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createAttendanceRecord = async (payload: CreateAttendanceRecordDto) => {
  try {
    return (await axiosInstance.post('/attendance', payload, { withCredentials: true })).data;
  } catch (err: any) {
    console.error("Create attendance error:", err.message);
    throw err;
  }
};

export const updateAttendanceRecord = async (id: string, payload: UpdateAttendanceRecordDto) => {
  try {
    return (await axiosInstance.put(`/attendance/${id}`, payload, { withCredentials: true })).data;
  } catch (err: any) {
    console.error("Update attendance error:", err.message);
    throw err;
  }
};

export const addPunchToAttendance = async (id: string, punch: any) => {
  try {
    const { data } = await axiosInstance.patch(`/attendance/${id}/punch`, punch, { withCredentials: true });
    return data;
  } catch (err: any) {
    console.error("Add punch error:", err.message);
    throw err;
  }
};

export const getAllAttendanceRecord =
  async (): Promise<AttendanceRecord[]> => {
    try {
      const { data } = await axiosInstance.get("/attendance");
      console.log("RAW API RESPONSE:", JSON.stringify(data, null, 2));

      return toArray(data).map((r: any): AttendanceRecord => ({
        id: toId(r),
        employeeId: r.employeeId,
        punches: (r.punches ?? []).map((p: any) => ({
          type: p.type,
          time: parseDate(p.time),
        })),
        totalWorkMinutes: r.totalWorkMinutes,
        hasMissedPunch: r.hasMissedPunch,
        exceptionIds: r.exceptionIds ?? [],
        finalisedForPayroll: r.finalisedForPayroll,
      }));
    } catch {
      return [];
    }
  };

function parseDate(dateString: any): Date {
  if (!dateString) return new Date();

  const date = new Date(dateString);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    console.warn(`Invalid date string: ${dateString}, using current date instead`);
    return new Date();
  }

  return date;
}

export const deleteAttendanceRecord = async (id: string) => {
  try {
    return await axiosInstance.delete(`/attendance/${id}`);
  } catch (error: any) {
    return null;
  }
};

export async function correctAttendanceRecord(attendanceRecordId: string, updatedPunches: Punch[]) {
  const response = await axiosInstance.patch(`/attendance/${attendanceRecordId}/correct`, { punches: updatedPunches, },
    {
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  return response.data;
}
