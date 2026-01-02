import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { patientSchema } from "../schema/patient.schema";
import type { PatientFormData } from "../types/patient.types";

export const usePatientForm = () => {
  return useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      registrationType: "patient",
      hospitalName: "CARE GENERAL HOSPITAL(NAR...)",
      gender: "Male",
      modality: "X-Ray",
      referralType: "Self",
      studyDate: "2024-08-24",
      patientName: "",
      patientId: "",
      age: "",
      phone: "",
      clinicalHistory: "",
    },
  });
};
