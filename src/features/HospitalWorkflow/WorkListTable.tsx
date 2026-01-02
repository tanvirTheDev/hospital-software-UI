import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { ArrowUpDown } from 'lucide-react';
import { WorklistPagination } from './WorkLIstPagination';

export const WorklistTable = () => {    
  return (
    <div className="border border-slate-400 rounded-sm overflow-hidden">
      <div className="bg-[#efe4e4] px-4 py-1 text-center font-semibold text-slate-800 border-b border-slate-400 text-sm">
        In Progress: 0 Total : 0
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#efe4e4]">
            <TableRow className="border-b-slate-400 hover:bg-[#efe4e4]">
              <TableHead className="w-[150px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Hospital Name</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[80px] border-r border-slate-400 p-2 h-auto align-middle text-center text-slate-800 font-bold">
                TAT (mins)
              </TableHead>

              <TableHead className="w-[100px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Patient ID</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[150px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Patient Name</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[50px] border-r border-slate-400 p-2 h-auto align-middle text-center text-slate-800 font-bold">
                Age
              </TableHead>

              <TableHead className="w-[60px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Mod</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[180px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Procedure Name</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[180px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-center gap-1 cursor-pointer">
                    <span>Assign DR Name</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[60px] border-r border-slate-400 p-2 h-auto align-top text-slate-800 font-bold">
                <div className="flex flex-col gap-1">
                  <span className="text-center block">Img</span>
                  <Input className="h-7 bg-white border-slate-400" />
                </div>
              </TableHead>

              <TableHead className="w-[80px] border-r border-slate-400 p-2 h-auto align-middle text-center text-slate-800 font-bold">
                Ref By
              </TableHead>

              <TableHead className="w-[100px] border-r border-slate-400 p-2 h-auto align-middle text-center text-slate-800 font-bold">
                Clinical History
              </TableHead>

              <TableHead className="w-[60px] p-2 h-auto align-middle text-center text-slate-800 font-bold">
                Edit
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={12}
                className="h-10 text-left pl-4 border-b border-b-slate-400"
              >
                No Records found.
              </TableCell>
            </TableRow>
            <TableRow className="bg-[#efe4e4] hover:bg-[#efe4e4]">
              <TableCell colSpan={12} className="p-2">
                <WorklistPagination />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};