import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { UseFormRegister, UseFormSetValue } from "react-hook-form";
import type { PatientFormData } from "../types/patient.types";

interface Props {
  register: UseFormRegister<PatientFormData>;
  setValue: UseFormSetValue<PatientFormData>;
}

export const PatientAdditionalInfo = ({ register, setValue }: Props) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-3">Patient ID :</Label>
        <Input {...register("patientId")} className="col-span-9 h-8 bg-white border-slate-400 focus-visible:ring-0 text-slate-800" />
      </div>

      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-3">Age :</Label>
        <Input {...register("age")} type="number" className="col-span-9 h-8 bg-white border-slate-400 focus-visible:ring-0 text-slate-800" />
      </div>

      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-3">Modality :</Label>
        <div className="col-span-9">
          <Select onValueChange={(v) => setValue("modality", v)}>
            <SelectTrigger className="h-8 bg-white border-slate-400 focus:ring-0 text-slate-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="X-Ray">X-Ray</SelectItem>
              <SelectItem value="MRI">MRI</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-3">Study Date :</Label>
        <Input {...register("studyDate")} type="date" className="col-span-9 h-8 bg-white border-slate-400 focus-visible:ring-0 text-slate-800" />
      </div>

      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-3">Phone :</Label>
        <Input {...register("phone")} type="tel" className="col-span-9 h-8 bg-white border-slate-400 focus-visible:ring-0 text-slate-800" />
      </div>
    </div>
  );
};
