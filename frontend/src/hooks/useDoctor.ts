import { useApi } from './UseApi';
import { api } from '@/api/api';

interface Doctor {
  id?: number;
  nombre: string;
  especialidad_id?: number;
}

export function useDoctors() {
  const doctors = useApi<Doctor[]>('/doctors');

  async function createDoctor(data: Omit<Doctor, 'id'>) {
    return api.post('/doctors', data);
  }

  async function updateDoctor(id: number, data: Partial<Doctor>) {
    return api.put(`/doctors/${id}`, data);
  }

  async function deleteDoctor(id: number) {
    return api.delete(`/doctors/${id}`);
  }

  return { ...doctors, createDoctor, updateDoctor, deleteDoctor };
}
