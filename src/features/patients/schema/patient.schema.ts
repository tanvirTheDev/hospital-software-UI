import * as z from "zod";

export const patientSchema = z.object({
  registrationType: z.string().optional(),
  hospitalName: z.string().optional(),
  patientId: z.string().optional(),
  patientName: z.string().optional(),
  age: z.string().optional(),
  gender: z.string().optional(),
  modality: z.string().optional(),
  procedure: z.string().optional(),
  studyDate: z.string().optional(),
  referralType: z.string().optional(),
  phone: z.string().optional(),
  checkedBy: z.string().optional(),
  clinicalHistory: z.string().optional(),
});
