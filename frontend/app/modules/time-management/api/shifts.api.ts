import axios from 'axios';
import { Shift } from '../types';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getShift = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/shifts/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createShift = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/shifts`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateShift = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/shifts/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllShifts = async (): Promise<Shift[]> => {
  try {
    const response = await axiosInstance.get("/shifts");

    const rawData = Array.isArray(response.data)
      ? response.data
      : response.data?.data ?? [];

    return rawData.map((item: any): Shift => ({
      id: String(item.id ?? item._id), // ← FIX
      name: item.name ?? "",
      shiftType: item.shiftType,
      startTime: item.startTime,
      endTime: item.endTime,
      punchPolicy: item.punchPolicy,
      graceInMinutes: item.graceInMinutes ?? 0,
      graceOutMinutes: item.graceOutMinutes ?? 0,
      requiresApprovalForOvertime: !!item.requiresApprovalForOvertime,
      active: item.active ?? true,
    }));
  } catch (error) {
    console.error("Error fetching shifts:", error);
    return [];
  }
};

export const getAlmostExpiredShifts = async (): Promise<any> => {
  try {
    const response = await axiosInstance.get("/shifts/expiring/list");
    return response.data;
  } catch (error) {
    console.error("Error fetching almost expired shifts:", error);
    return [];
  }
};

export const getExpiredShifts = async (): Promise<any> => {
  try {
    const response = await axiosInstance.get("/shifts/expired/list");
    return response.data;
  } catch (error) {
    console.error("Error fetching expired shifts:", error);
    return [];
  }
};

export const deleteShift = async (id: string) => {
  try {
    return await axiosInstance.delete(`/shifts/${id}`);
  } catch (error: any) {
    return null;
  }
};
