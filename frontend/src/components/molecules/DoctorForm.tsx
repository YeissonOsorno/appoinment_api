import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface DoctorFormProps {
  onSubmit: (data: { name: string; specialtyId?: number }) => Promise<void>;
  initialData?: { name: string; specialtyId?: number };
  action: "create" | "edit";
}

export function DoctorForm({ onSubmit, initialData, action }: DoctorFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [specialtyId, setSpecialtyId] = useState(initialData?.specialtyId || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ name, specialtyId: Number(specialtyId) });
    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{action === "create" ? "Nuevo Doctor" : "Editar"}</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {action === "create" ? "Agregar Doctor" : "Editar Doctor"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 mt-3">
          <div>
            <label className="text-sm">Nombre</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm">Especialidad (ID)</label>
            <Input
              type="number"
              value={specialtyId}
              onChange={(e) => setSpecialtyId(e.target.value)}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Guardando..." : "Guardar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
