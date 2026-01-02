import type { UseFormRegister } from "react-hook-form";
import type { PatientFormData } from "../types/patient.types";

export const PatientClinicalHistory = ({
  register,
}: {
  register: UseFormRegister<PatientFormData>;
}) => (
  <div className="border rounded-md bg-white overflow-hidden">
    <div className="px-4 py-1 border-b text-sm font-medium">
      Clinical History
    </div>
    <div className="p-3">
      <textarea
        {...register("clinicalHistory")}
        className="w-full h-20 border rounded-md p-2 resize-none"
      />
    </div>
  </div>
);
