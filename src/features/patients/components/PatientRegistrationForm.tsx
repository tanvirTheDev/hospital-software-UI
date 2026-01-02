import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { usePatientForm } from "../hooks/usePatientForm";
import { PatientAdditionalInfo } from "./PatientAdditionalInfo";
import { PatientBasicInfo } from "./PatientBasicInfo";
import { PatientClinicalHistory } from "./PatientClinicalHistory";
import { PatientFileUpload } from "./PatientFileUpload";
import { PatientFormHeader } from "./PatientFormHeader";


export const PatientRegistrationForm = () => {
  const { register, handleSubmit, setValue } = usePatientForm();

  const onSubmit = (data: any) => {
    console.log(data);
    alert("Patient Registered");
  };

  return (
    <div className="p-4 text-sm bg-[#FAF0F0]">
      <PatientFormHeader /> 

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
          <PatientBasicInfo register={register} setValue={setValue} />
          <PatientAdditionalInfo register={register} setValue={setValue} />
        </div>
    
        <PatientClinicalHistory register={register} />
        <PatientFileUpload />

        <Button type="submit" className="w-full h-10 bg-blue-500 text-white hover:bg-blue-600">
          <Save className="h-5 w-5 mr-2" /> Save
        </Button>
      </form>
    </div>
  );
};
