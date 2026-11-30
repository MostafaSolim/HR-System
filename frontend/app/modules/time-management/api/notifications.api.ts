import axios from 'axios';
import { NotificationLog } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getNotification = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/notification/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createNotification = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/notification`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateNotification = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/notification/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllNotification = async (): Promise<NotificationLog[]> => {
  try {
    const { data } = await axiosInstance.get("/notification");
    return toArray(data).map((n: any): NotificationLog => ({
      id: toId(n),
      to: n.to,
      type: n.type,
      message: n.message,
    }));
  } catch {
    return [];
  }
};

export const deleteNotification = async (id: string) => {
  try {
    return await axiosInstance.delete(`/notification/${id}`);
  } catch (error: any) {
    return null;
  }
};
