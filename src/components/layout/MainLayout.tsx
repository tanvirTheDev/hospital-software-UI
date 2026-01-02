import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';



export const MainLayout = () => {
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>
        <Sidebar.Header />
        
        <div className="flex-1 py-2">
            <Sidebar.Item 
                label="Hospital WorkList" 
                value="hospital-worklist"
                onClick={() => navigate('/hospital-worklist')} 
            />
            <Sidebar.Item 
                icon={<UserPlus size={20} />} 
                label="Patient Registration" 
                value="patient-registration"
                onClick={() => navigate('/patient-registration')} 
            />
            <Sidebar.Item 
                label="Report Dispatched" 
                value="report-dispatched"
                onClick={() => navigate('/report-dispatched')} 
            />
        </div>
      </Sidebar>
      
      {/* Main Content Area - Adjust padding for desktop sidebar */}
      <div className="flex-1 flex flex-col overflow-hidden md:pl-72 transition-all duration-300 w-full">
        <Header onMenuClick={() => setMobileOpen(true)} /> 
        <main className="flex-1 overflow-auto p-4 md:p-6 w-full max-w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

