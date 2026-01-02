import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPlus } from "lucide-react";
import type { UseFormRegister, UseFormSetValue } from "react-hook-form";
import type { PatientFormData } from "../types/patient.types";

interface Props {
  register: UseFormRegister<PatientFormData>;
  setValue: UseFormSetValue<PatientFormData>;
}

export const PatientBasicInfo = ({ register, setValue }: Props) => {
  return (
    <div className="space-y-4 p-4">
      {/* Hospital */}
      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-4">Hospital Name :</Label>
        <div className="col-span-8">
          <Select onValueChange={(v) => setValue("hospitalName", v)}>
            <SelectTrigger className="h-8 bg-white border-slate-400 focus:ring-0 text-slate-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CARE GENERAL HOSPITAL(NAR...)">
                CARE GENERAL HOSPITAL(NAR...)
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Patient Name */}
      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-4">Patient Name :</Label>
        <Input {...register("patientName")} className="col-span-8 h-8 bg-white border-slate-400 focus-visible:ring-0 text-slate-800" />
      </div>

      {/* Gender */}
      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-4">Gender :</Label>
        <div className="col-span-8">
          <Select onValueChange={(v) => setValue("gender", v)}>
            <SelectTrigger className="h-8 bg-white border-slate-400 focus:ring-0 text-slate-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Ref By */}
      <div className="grid grid-cols-12 gap-2 items-center">
        <div className="col-span-4 flex justify-between">
          <Label>Ref By :</Label>
          <Button size="sm" variant="secondary">
            <UserPlus className="h-3 w-3" />
          </Button>
        </div>
        <div className="col-span-8">
          <Select onValueChange={(v) => setValue("referralType", v)}>
            <SelectTrigger className="h-8 bg-white border-slate-400 focus:ring-0 text-slate-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Self">Self</SelectItem>
              <SelectItem value="Doctor">Doctor</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Checked By */}
      <div className="grid grid-cols-12 gap-2 items-center">
        <Label className="col-span-4">Checked By :</Label>
        <div className="col-span-8">
          <Select onValueChange={(v) => setValue("checkedBy", v)}>
            <SelectTrigger className="h-8 bg-white border-slate-400 focus:ring-0 text-slate-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Dr Smith">Dr Smith</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
