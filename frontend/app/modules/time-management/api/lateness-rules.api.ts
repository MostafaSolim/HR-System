import axios from 'axios';
import { LatenessRule } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

export const getLatenessRule = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/lateness/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const createLatenessRule = async (payload: any) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/lateness`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateLatenessRule = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/lateness/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const deleteLatenessRule = async (id: string) => {
  try {
    const { data } = await axios.delete(`${BASE_URL}/lateness/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllLatenessRule = async (): Promise<LatenessRule[]> => {
  try {
    const { data } = await axiosInstance.get("/lateness");
    return toArray(data).map((r: any): LatenessRule => ({
      id: toId(r),
      name: r.name,
      description: r.description,
      gracePeriodMinutes: r.gracePeriodMinutes,
      deductionForEachMinute: r.deductionForEachMinute,
      active: r.active,
    }));
  } catch {
    return [];
  }
};

export const deleteLateness = async (id: string) => {
  try {
    return await axiosInstance.delete(`/lateness/${id}`);
  } catch (error: any) {
    return null;
  }
};
