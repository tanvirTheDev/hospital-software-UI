import { type ReportEntry } from '@/components/mockData/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type ColumnDef } from '@tanstack/react-table';
import {
    ArrowUpDown,
    ChevronRight as ChevronRightIcon,
} from 'lucide-react';

export const reportDispatchedColumns: ColumnDef<ReportEntry>[] = [
  {
    id: 'expand',
    header: () => <div className="w-8"></div>,
    cell: () => (
      <div className="flex justify-center">
        <ChevronRightIcon className="h-4 w-4 text-slate-500" />
      </div>
    ),
    size: 40,
  },
  {
    id: 'addendum',
    header: () => (
      <div className="min-w-[100px] text-center">
        <div className="font-normal text-slate-700 pb-1">Addendum</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: () => (
      <div className="text-center">
        <Button
          size="sm"
          className="h-6 bg-[#3b82f6] hover:bg-blue-600 text-white rounded-[2px] text-[10px] px-2 font-normal"
        >
          Addendum
        </Button>
      </div>
    ),
  },
  {
    accessorKey: 'entryTime',
    header: () => (
      <div className="text-center font-normal text-slate-700">Entry Time</div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-medium text-slate-700">
        {row.getValue('entryTime')}
      </div>
    ),
  },
  {
    accessorKey: 'elapsed',
    header: () => (
      <div className="text-center font-normal text-slate-700">Elapsed</div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-medium text-slate-700">
        {row.getValue('elapsed')}
      </div>
    ),
  },
  {
    accessorKey: 'patientId',
    header: () => (
      <div className="min-w-[90px]">
        <div className="font-normal text-slate-700 pb-1">Patient ID</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-medium text-slate-700">
        {row.getValue('patientId')}
      </div>
    ),
  },
  {
    accessorKey: 'name',
    header: () => (
      <div className="min-w-[150px] text-center">
        <div className="font-normal text-slate-700 pb-1">Patient Name</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="font-bold text-slate-800 px-2">
        {row.getValue('name')}
      </div>
    ),
  },
  {
    accessorKey: 'modality',
    header: () => (
      <div className="min-w-[70px] text-center">
        <div className="font-normal text-slate-700 pb-1">Modalit</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-bold text-slate-700">
        {row.getValue('modality')}
      </div>
    ),
  },
  {
    accessorKey: 'procedure',
    header: () => (
      <div className="min-w-[150px]">
        <div className="flex items-center justify-between font-normal text-slate-700 pb-1">
          Procedure Name <ArrowUpDown className="h-3 w-3" />
        </div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="font-medium text-slate-700 px-2">
        {row.getValue('procedure')}
      </div>
    ),
  },
  {
    accessorKey: 'doctor',
    header: () => (
      <div className="min-w-[120px] text-center">
        <div className="font-normal text-slate-700 pb-1">DR. Name</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="font-medium text-slate-700 px-2">
        {row.getValue('doctor')}
      </div>
    ),
  },
  {
    accessorKey: 'dispatchStatus',
    header: () => (
      <div className="min-w-[60px] text-center font-normal text-slate-700">
        Dispated
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center font-medium text-slate-700">
        {row.getValue('dispatchStatus')}
      </div>
    ),
  },
  {
    id: 'img',
    header: () => (
      <div className="min-w-[50px] text-center">
        <div className="font-normal text-slate-700 pb-1">Img</div>
        <Input className="h-6 w-full text-xs rounded-[2px] border-slate-300 focus-visible:ring-0" />
      </div>
    ),
    cell: () => (
      <div className="flex justify-center">
        <div className="w-4 h-4 border border-slate-300 rounded-[2px]"></div>
      </div>
    ),
  },
  {
    id: 'report',
    header: () => (
      <div className="min-w-[80px] text-center font-normal text-slate-700">
        Report
      </div>
    ),
    cell: () => <div></div>,
  },
];