import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface ReportDispatchedFiltersProps {
  dispatchedFilter: string;
  onDispatchedFilterChange: (value: string) => void;
}

export const ReportDispatchedFilters = ({
  dispatchedFilter,
  onDispatchedFilterChange,
}: ReportDispatchedFiltersProps) => {
  return (
    <div className="bg-[#fff9f9] p-3 rounded-md border border-red-100 flex flex-wrap items-center gap-4">
      <Input
        placeholder="Inout patient ID"
        className="w-[140px] h-8 bg-white border-slate-400 text-slate-700 rounded-[4px] focus-visible:ring-0 placeholder:text-slate-500"
      />

      <div className="w-[260px]">
        <Select defaultValue="care-general">
          <SelectTrigger className="w-full h-8 bg-white border-slate-400 text-slate-700 rounded-[4px] focus:ring-0">
            <SelectValue placeholder="Select Hospital" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="care-general">CARE GENERAL HOSPITAL</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-800 whitespace-nowrap">
          Date From :
        </span>
        <Input
          type="date"
          defaultValue="2024-08-24"
          className="w-[120px] h-8 bg-white border-slate-400 text-slate-700 block rounded-[4px] focus-visible:ring-0"
        />
        <Input
          type="date"
          defaultValue="2024-08-24"
          className="w-[120px] h-8 bg-white border-slate-400 text-slate-700 block rounded-[4px] focus-visible:ring-0"
        />
      </div>

      <div className="flex items-center gap-3 ml-2">
        <span className="text-sm font-medium text-slate-800 whitespace-nowrap">
          Dispatched :
        </span>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              name="dispatched"
              className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-400"
              checked={dispatchedFilter === 'all'}
              onChange={() => onDispatchedFilterChange('all')}
            />
            <span className="text-slate-700">All</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              name="dispatched"
              className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-400"
              checked={dispatchedFilter === 'yes'}
              onChange={() => onDispatchedFilterChange('yes')}
            />
            <span className="text-slate-700">Yes</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              name="dispatched"
              className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-400"
              checked={dispatchedFilter === 'no'}
              onChange={() => onDispatchedFilterChange('no')}
            />
            <span className="text-slate-700">No</span>
          </label>
        </div>
      </div>

      <Button className="bg-[#3b82f6] hover:bg-blue-600 text-white h-8 px-6 ml-auto rounded-[4px] font-normal">
        Populated
      </Button>
    </div>
  );
};