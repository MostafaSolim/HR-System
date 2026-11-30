import axios from 'axios';
import { CreateOvertimeRuleDto, OvertimeRule } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

// ============================================================
// Overtime
// ============================================================

export const getOvertime = async () => {
  const { data } = await axiosInstance.get<OvertimeRule[]>('/overtime');
  return data;
};

export const createOvertime = async (payload: CreateOvertimeRuleDto) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/overtime`, payload, {
      withCredentials: true,
    });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    throw error;
  }
};

export const updateOvertime = (id: string, payload: Pick<OvertimeRule, 'active'>) =>
  axiosInstance.put(`/overtime/${id}`, payload);

export const getAllOvertime = async (): Promise<OvertimeRule[]> => {
  try {
    const { data } = await axiosInstance.get("/overtime");
    return toArray(data).map((o: any): OvertimeRule => ({
      id: toId(o),
      name: o.name,
      description: o.description,
      active: o.active,
      approved: o.approved,
    }));
  } catch {
    return [];
  }
};

export const deleteOvertime = (id: string) => axiosInstance.delete(`/overtime/${id}`);
