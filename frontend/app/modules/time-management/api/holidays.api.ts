import axios from 'axios';
import { Holiday } from '../types';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getHoliday = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/holidays/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createHoliday = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/holidays`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateHoliday = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/holidays/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllHolidays = async (): Promise<Holiday[]> => {
  try {
    const { data } = await axiosInstance.get("/holidays");

    const list = Array.isArray(data) ? data : data?.data ?? [];

    return list
      .map((h: any) => {
        const id = h._id;

        return {
          id: String(id),
          type: h.type,
          startDate: h.startDate,
          endDate: h.endDate,
          name: h.name,
          active: h.active,
        };
      })
      .filter(Boolean) as Holiday[];
  } catch (error) {
    return [];
  }
};

export const deleteHoliday = async (id: string) => {
  try {
    return await axiosInstance.delete(`/holidays/${id}`);
  } catch (error) {
    throw error;
  }
};
