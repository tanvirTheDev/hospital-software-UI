import { WorklistFilters } from "@/features/HospitalWorkflow/WorkListFilter";
import { WorklistTable } from "@/features/HospitalWorkflow/WorkListTable";

export default function HospitalWorkList() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Worklist</h1>
      </div>

      <WorklistFilters />
      <WorklistTable />
    </div>
  );
}
