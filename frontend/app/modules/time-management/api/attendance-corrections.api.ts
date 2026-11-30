import axios from 'axios';
import { AttendanceCorrectionRequest, CreateAttendanceCorrectionRequestDto } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getAttendanceCorrection = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/attendanceCorrection/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createAttendanceCorrection = async (payload: any) => {
  try {
    const { data } = await axiosInstance.post(`/attendanceCorrection`, payload);
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateAttendanceCorrection = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/attendanceCorrection/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

// ============================================================
// All
// ============================================================

export const getAllAttendanceCorrections =
  async (): Promise<AttendanceCorrectionRequest[]> => {
    try {
      const { data } = await axiosInstance.get("/attendanceCorrection");
      return toArray(data).map((r: any): AttendanceCorrectionRequest => ({
        id: toId(r),
        employeeId: r.employeeId,
        attendanceRecord: r.attendanceRecord,
        reason: r.reason,
        status: r.status,
      }));
    } catch {
      return [];
    }
  };

// ============================================================
// Update
// ============================================================

// ============================================================
// Delete
// ============================================================

export const deleteAttendanceCorrection = async (id: string) => {
  try {
    return await axiosInstance.delete(`/attendanceCorrection/${id}`);
  } catch (error: any) {
    return null;
  }
};

export async function submitAttendanceCorrection(dto: CreateAttendanceCorrectionRequestDto) {

  const res = await axiosInstance.post(
    "/attendanceCorrections",
    dto,
    {
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  return res.data;
}

export async function getPendingCorrectionsForManager() {
  const res = await axiosInstance.get(
    '/attendanceCorrections/pending',
    {
      headers: {
        // Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  return res.data;
}

export async function approveAttendanceCorrection(id: string) {
  const res = await axiosInstance.post(
    `/attendanceCorrections/approve/${id}`,
    {}
  );
  return res.data;
}

export async function rejectAttendanceCorrection(id: string) {
  const res = await axiosInstance.post(
    `/attendanceCorrections/reject/${id}`,
    {}
  );
  return res.data;
}

// ============================================================
// Escalation Dashboard (US 18)
// ============================================================

export const escalatePendingRequests = async () => {
  try {
    const response = await axiosInstance.post('/escalate-pending-requests');
    return response.data;
  } catch (error: any) {
    console.error("Error escalating pending requests:", error.message);
    throw error;
  }
};
