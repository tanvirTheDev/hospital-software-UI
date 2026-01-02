import { z } from "zod";
import { patientSchema } from "../schema/patient.schema";

export type PatientFormData = z.infer<typeof patientSchema>;
