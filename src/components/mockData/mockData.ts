
// Types
export type ReportEntry = {
    id: string;
    patientId: string;
    name: string;
    modality: string;
    procedure: string;
    doctor: string;
    elapsed: number;
    dispatchStatus: string;
    entryTime: string;
};

// Mock Data
export const MOCK_DATA: ReportEntry[] = [
    { id: '1', patientId: '0086642', name: 'Ajit Barman', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Dr. Sahera Khatun', elapsed: 3, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '2', patientId: '0086678', name: 'kamal Bhuiya', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Dr. Sahera Khatun', elapsed: 6, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '3', patientId: '0086673', name: 'Kishore Biwas', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Prof. Dr.M.I. Mondal', elapsed: 7, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '4', patientId: '0086670', name: 'Mrs.Hasana Begum', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Prof. Dr.M.I. Mondal', elapsed: 3, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '5', patientId: '0086671', name: 'Sifa', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Prof. Dr.M.I. Mondal', elapsed: 4, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '6', patientId: '0086691', name: 'Rokon', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Dr. Sahera Khatun', elapsed: 9, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '7', patientId: '0086659', name: 'Tahar Mia', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Prof. Dr.M.I. Mondal', elapsed: 5, dispatchStatus: '0 W', entryTime: '24/08/2024' },
    { id: '8', patientId: '0086699', name: 'Test User 1', modality: 'X-Ray-0', procedure: 'X-RAY OF CHEST P/A', doctor: 'Dr. Test', elapsed: 2, dispatchStatus: '0 W', entryTime: '24/08/2024' },
];