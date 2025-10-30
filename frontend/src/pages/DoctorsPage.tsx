import { useState } from "react";
import { useDoctors } from "@/hooks/useDoctor";
import { DoctorForm } from "@/components/molecules/DoctorForm";
import { DoctorTable } from "@/components/molecules/DoctorTable";

export default function DoctorsPage() {
  const { data: doctors, loading, error, createDoctor, updateDoctor, deleteDoctor } = useDoctors();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const handleCreate = async (data: { nombre: string; especialidad_id?: number }) => {
    await createDoctor(data);
    window.location.reload();
  };

  const handleUpdate = async (data: { nombre: string; especialidad_id?: number }) => {
    if (selectedDoctor) {
      await updateDoctor(selectedDoctor.id, data);
      window.location.reload();
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Eliminar este doctor?")) {
      await deleteDoctor(id);
      window.location.reload();
    }
  };

  if (loading) return <p className="p-4">Cargando...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gestión de Doctores</h1>
        <DoctorForm onSubmit={handleCreate} action="create" />
      </div>

      <DoctorTable
        doctors={doctors || []}
        onEdit={(doctor:any) => setSelectedDoctor(doctor)}
        onDelete={handleDelete}
      />

      {selectedDoctor && (
        <DoctorForm
          onSubmit={handleUpdate}
          initialData={selectedDoctor}
          action="edit"
        />
      )}
    </div>
  );
}
