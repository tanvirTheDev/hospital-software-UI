import { Label } from "@/components/ui/label";

export const PatientFormHeader = () => (
  <div className="flex items-center gap-6 pb-4">

    <div className="flex items-center space-x-2">
      <input
        type="radio"
        name="registrationMode"
        defaultChecked
        className="w-5 h-5 accent-blue-600"
      />
      <Label className="font-medium text-slate-800">
        Patient Registration
      </Label>
    </div>

    <div className="flex items-center space-x-2">
      <input
        type="radio"
        name="registrationMode"
        className="w-5 h-5 accent-blue-600"
      />
      <Label className="text-slate-500">
        DICOM Upload
      </Label>
    </div>

  </div>
);
