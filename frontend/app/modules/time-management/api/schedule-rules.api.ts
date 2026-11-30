import axios from 'axios';
import { ScheduleRule } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getSchedule = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/schedule/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createSchedule = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/schedule`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateSchedule = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/schedule/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const deleteSchedule = async (id: string) => {
  try {
    const { data } = await axios.delete(`${BASE_URL}/schedule/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllSchedule = async (): Promise<ScheduleRule[]> => {
  try {
    const { data } = await axiosInstance.get("/schedule");
    return toArray(data).map((s: any): ScheduleRule => ({
      id: toId(s),
      name: s.name,
      pattern: s.pattern,
      active: s.active,
    }));
  } catch {
    return [];
  }
};
