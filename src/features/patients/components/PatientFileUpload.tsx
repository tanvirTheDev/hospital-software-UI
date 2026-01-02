import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export const PatientFileUpload = () => (
  <div className="border rounded-md bg-white p-4">
    <Input type="file" id="file-upload" className="hidden" />
    <Label
      htmlFor="file-upload"
      className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
    >
      <Plus className="h-4 w-4" /> Browse / Drop File
    </Label>
  </div>
);
