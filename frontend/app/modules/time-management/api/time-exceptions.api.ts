import axios from 'axios';
import { TimeException } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getTimeException = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/timeException/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createTimeException = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/timeException`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateTimeException = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/timeException/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllTimeExceptions = async (): Promise<TimeException[]> => {
  try {
    const { data } = await axiosInstance.get("/timeException");
    return toArray(data).map((e: any): TimeException => ({
      id: toId(e),
      employeeId: e.employeeId,
      type: e.type,
      attendanceRecordId: e.attendanceRecordId,
      assignedTo: e.assignedTo,
      status: e.status,
      reason: e.reason,
    }));
  } catch {
    return [];
  }
};

export const deleteTimeException = async (id: string) => {
  try {
    return await axiosInstance.delete(`/timeException/${id}`);
  } catch (error: any) {
    return null;
  }
};

// ============================================================
// Time Exception Approval (US 14)
// ============================================================

export const approveTimeException = async (id: string) => {
  try {
    const response = await axiosInstance.post(`/timeException/${id}/approve`);
    return response.data;
  } catch (error: any) {
    console.error("Error approving time exception:", error.message);
    throw error;
  }
};

export const rejectTimeException = async (id: string, reason?: string) => {
  try {
    const response = await axiosInstance.post(`/timeException/${id}/reject`, { reason });
    return response.data;
  } catch (error: any) {
    console.error("Error rejecting time exception:", error.message);
    throw error;
  }
};

// ============================================================
// Employee Lateness History (US 12)
// ============================================================

export interface LatenessHistory {
  lateCount: number;
  isRepeatedOffender: boolean;
  lateDates: Date[];
  threshold: number;
}

export const getEmployeeLatenessHistory = async (employeeId: string): Promise<LatenessHistory> => {
  try {
    const response = await axiosInstance.get(`/employees/${employeeId}/lateness-history`);
    return response.data;
  } catch (error: any) {
    console.error("Error fetching lateness history:", error.message);
    throw error;
  }
};

export interface RepeatedLatenessItem {
  employeeId: string;
  lateCount: number;
  lateDates: Date[];
}

export const getRepeatedLatenessReport = async (): Promise<RepeatedLatenessItem[]> => {
  try {
    const response = await axiosInstance.get('/reports/repeated-lateness');
    return response.data;
  } catch (error: any) {
    console.error("Error fetching repeated lateness report:", error.message);
    return [];
  }
};
