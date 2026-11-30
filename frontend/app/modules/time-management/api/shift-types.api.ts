import axios from 'axios';
import { ShiftType } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getShiftType = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/shift-type/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createShiftType = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/shift-type`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateShiftType = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/shift-type/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllShiftsType = async (): Promise<ShiftType[]> => {
  try {
    const { data } = await axiosInstance.get("/shift-type");
    return toArray(data).map((s: any): ShiftType => ({
      id: toId(s),
      name: s.name,
      active: s.active,
    }));
  } catch {
    return [];
  }
};

export const deleteShiftType = async (id: string) => {
  try {
    return await axiosInstance.delete(`/shift-type/${id}`);
  } catch (error: any) {
    return null;
  }
};
