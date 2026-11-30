import axios from 'axios';
import { ShiftAssignment } from '../types';
import { toArray, toId } from './utils';
import axiosInstance, { BASE_URL } from './axiosinstance';

const mapShiftAssignment = (a: any): ShiftAssignment => ({
  id: toId(a),
  employeeId: a.employeeId,
  departmentId: a.departmentId,
  positionId: a.positionId,
  shiftId: a.shiftId,
  scheduleRuleId: a.scheduleRuleId,
  startDate: new Date(a.startDate),
  endDate: a.endDate ? new Date(a.endDate) : undefined,
  status: a.status,
});

// ============================================================
// ShiftAssignment
// ============================================================

export const getShiftAssignmentsByEmployee = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/shift-assignments/employee/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return [];
  }
};

export const updateShiftAssignmentByEmployee = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/shift-assignments/employee/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getShiftAssignmentsByPosition = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/shift-assignments/position/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return [];
  }
};

export const getShiftAssignmentsByDepartment = async (id: string) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/shift-assignments/department/${id}`, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return [];
  }
};

export const updateShiftAssignmentByPosition = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/shift-assignments/position/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const updateShiftAssignmentByDepartment = async (id: string, payload: any) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/shift-assignments/department/${id}`, payload, { withCredentials: true });
    return data;
  } catch (error: any) {
    console.error("Error:", error.message);
    return null;
  }
};

export const getAllShiftAssignmentsByDepartment =
  async (): Promise<ShiftAssignment[]> => {
    try {
      const { data } = await axiosInstance.get("/shift-assignments/department");
      return toArray(data).map(mapShiftAssignment);
    } catch {
      return [];
    }
  };

export const getAllShiftAssignmentsByEmployee =
  async (): Promise<ShiftAssignment[]> => {
    try {
      const { data } = await axiosInstance.get("/shift-assignments/employee");
      return toArray(data).map(mapShiftAssignment);
    } catch {
      return [];
    }
  };

export const getAllShiftAssignmentsByPosition =
  async (): Promise<ShiftAssignment[]> => {
    try {
      const { data } = await axiosInstance.get("/shift-assignments/position");
      return toArray(data).map(mapShiftAssignment);
    } catch {
      return [];
    }
  };

export const getAllShiftAssignments =
  async (): Promise<ShiftAssignment[]> => {
    try {
      const { data } = await axiosInstance.get("/shift-assignments");
      return toArray(data).map(mapShiftAssignment);
    } catch {
      return [];
    }
  };

// ============================================================
// Get One
// ============================================================

// ============================================================
// Create
// ============================================================

export const createShiftAssignmentByDepartment = async (payload: any): Promise<any> => {
  try {
    const response = await axiosInstance.post('/shift-assignments/department');
    return {
      success: true,
      data: response.data,
      status: response.status
    };
  } catch (error: any) {
    return giveError(error);
  }
};

export const createShiftAssignmentByEmployee = async (payload: any): Promise<any> => {
  try {
    const response = await axiosInstance.post('/shift-assignments/employee', payload);
    return {
      success: true,
      data: response.data,
      status: response.status
    };
  } catch (error: any) {
    return giveError(error);
  }
};

export const createShiftAssignmentByPosition = async (payload: any): Promise<any> => {
  try {
    const response = await axiosInstance.post('/shift-assignments/position');
    return {
      success: true,
      data: response.data,
      status: response.status
    };
  } catch (error: any) {
    return giveError(error);
  }
};

export const deleteShiftAssignmentByDepartment = async (id: string) => {
  try {
    return await axiosInstance.delete(`/shift-assignments/department/${id}`);
  } catch (error: any) {
    return null;
  }
};

export const deleteShiftAssignmentByEmployee = async (id: string) => {
  try {
    return await axiosInstance.delete(`/shift-assignments/employee/${id}`);
  } catch (error: any) {
    return null;
  }
};

export const deleteShiftAssignmentByPosition = async (id: string) => {
  try {
    return await axiosInstance.delete(`/shift-assignments/position/${id}`);
  } catch (error: any) {
    return null;
  }
};

async function giveError(error: any) {
  const errorResponse = {
    success: false,
    error: {
      message: 'Unknown error occurred',
      details: '',
      code: 'UNKNOWN_ERROR',
      conflicts: [] as any[],
      status: error.response?.status || 0
    }
  };

  // Handle different types of errors
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    errorResponse.error.status = error.response.status;
    errorResponse.error.message = error.response.data?.message || error.response.statusText || 'Server error';
    errorResponse.error.details = error.response.data;

    // Specific handling for overlap errors (400 Bad Request)
    if (error.response.status === 400) {
      errorResponse.error.code = 'VALIDATION_ERROR';

      // Check if it's an overlap error
      const errorMsg = error.response.data?.message || '';
      if (errorMsg.toLowerCase().includes('overlap')) {
        errorResponse.error.code = 'OVERLAP';
        errorResponse.error.message = 'conflicts with existing item';

        // Try to extract conflict details if available
        if (error.response.data) {
          errorResponse.error.conflicts = [error.response.data];
        }
      }
    }

    // Handle other status codes
    else if (error.response.status === 401) {
      errorResponse.error.code = 'UNAUTHORIZED';
      errorResponse.error.message = 'Authentication required';
    }
    else if (error.response.status === 403) {
      errorResponse.error.code = 'FORBIDDEN';
      errorResponse.error.message = 'You do not have permission to assign shifts';
    }
    else if (error.response.status === 404) {
      errorResponse.error.code = 'NOT_FOUND';
      errorResponse.error.message = 'Employee or shift not found';
    }
    else if (error.response.status === 409) {
      errorResponse.error.code = 'CONFLICT';
      errorResponse.error.message = 'Shift assignment conflict';
    }
    else if (error.response.status >= 500) {
      errorResponse.error.code = 'SERVER_ERROR';
      errorResponse.error.message = 'Internal server error. Please try again later.';
    }

  } else if (error.request) {
    // The request was made but no response was received
    errorResponse.error.code = 'NETWORK_ERROR';
    errorResponse.error.message = 'Network error. Please check your connection.';
    errorResponse.error.details = error.request;

  } else {
    // Something happened in setting up the request that triggered an Error
    errorResponse.error.code = 'REQUEST_ERROR';
    errorResponse.error.message = error.message || 'Failed to create request';
  }

  // Return the structured error so the component can handle it properly
  return errorResponse;
}

export async function getEmployeeSchedule(from: string, to: string) {
  const { data } = await axiosInstance.get<{ id: string; title: string; start: string; end: string; extendedProps: Record<string, string> }[]>('/employees/me/schedule', { params: { from, to } });
  return data;
}
