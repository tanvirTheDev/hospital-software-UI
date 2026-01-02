import { MOCK_DATA } from '@/components/mockData/mockData';
import { DataTable } from '@/components/tables/DataTable';
import { reportDispatchedColumns } from '@/features/ReportDispatched/ReportDispatchedColumns';
import { ReportDispatchedFilters } from '@/features/ReportDispatched/ReportDispatchedFilters';

import { useState } from 'react';

export default function ReportDispatchedPage() {
  const [dispatchedFilter, setDispatchedFilter] = useState('no');

  return (
    <div className="space-y-4 font-sans text-sm">
      <div className="flex items-center justify-between">
        <h1 className="text-base font-bold text-black border-b border-gray-200 pb-2 w-full">
          Report Dispatched
        </h1>
      </div>

      <ReportDispatchedFilters
        dispatchedFilter={dispatchedFilter}
        onDispatchedFilterChange={setDispatchedFilter}
      />

      <DataTable columns={reportDispatchedColumns} data={MOCK_DATA} />
    </div>
  );
}
