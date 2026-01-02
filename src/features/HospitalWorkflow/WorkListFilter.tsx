import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export const WorklistFilters = () => {
  return (
    <div className="bg-[#fff9f9] p-4 rounded-md border border-red-100 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
          Hospital Name:
        </span>
        <Select defaultValue="care-general">
          <SelectTrigger className="w-[280px] h-8 bg-white border-slate-400 text-slate-700">
            <SelectValue placeholder="Select Hospital" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="care-general">
              CARE GENERAL HOSPITAL(NAR...)
            </SelectItem>
            <SelectItem value="other">Other Hospital</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
          Date From:
        </span>
        <Input
          type="date"
          className="w-[130px] h-8 bg-white border-slate-400 text-slate-700 block"
        />
      </div>

      <div className="flex items-center gap-2">
        <Input
          type="date"
          className="w-[130px] h-8 bg-white border-slate-400 text-slate-700 block"
        />
      </div>

      <Button className="bg-blue-500 hover:bg-blue-600 text-white h-8 px-6 ml-auto lg:ml-0">
        Populate
      </Button>
    </div>
  );
};