import { Settings, X } from 'lucide-react';
import { createContext, useContext, useState } from 'react';

const SidebarContext = createContext<{
  activeItem: string;
  setActiveItem: (item: string) => void;
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
} | null>(null);

interface SidebarProps {
    children: React.ReactNode;
    mobileOpen?: boolean;
    setMobileOpen?: (open: boolean) => void;
}

export const Sidebar = ({ children, mobileOpen = false, setMobileOpen = () => {} }: SidebarProps) => {
  const [activeItem, setActiveItem] = useState('hospital-worklist');
  const [expanded, setExpanded] = useState(true);

  return (
    <SidebarContext.Provider value={{ activeItem, setActiveItem, expanded, setExpanded, mobileOpen, setMobileOpen }}>
      <>
        {/* Mobile Overlay */}
        {mobileOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setMobileOpen(false)}
            />
        )}

        {/* Sidebar Aside */}
        <aside 
            className={`
                bg-[#333333] text-white min-h-screen fixed left-0 top-0 h-full overflow-y-auto 
                transition-transform duration-300 ease-in-out z-50 flex flex-col
                ${expanded ? 'w-72' : 'w-20'}
                ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}
        >
            {/* Mobile Close Button */}
            <div className="md:hidden absolute top-4 right-4 z-[60]">
                <button onClick={() => setMobileOpen(false)} className="text-white p-1">
                    <X size={24} />
                </button>
            </div>
            {children}
        </aside>
      </>
    </SidebarContext.Provider>
  );
};

Sidebar.Header = () => {
    const context = useContext(SidebarContext);
    if (!context) throw new Error('Sidebar.Header must be used within Sidebar');
    const { expanded } = context;

    return (
        <div className={`flex flex-col items-center justify-center p-6 border-b border-gray-600 bg-[#333333] relative transition-all duration-300 ${expanded ? 'min-h-[220px]' : 'min-h-[100px]'}`}>
             {/* Logo Container */}
             <div className="relative mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-green-800 rounded flex items-center justify-center shadow-lg border-2 border-yellow-500">
                    <span className="text-5xl font-bold text-yellow-500 font-serif">Gh</span>
                </div>
            </div>
            
            {expanded && (
                <div className="text-center w-full">
                    <div className="flex items-center justify-center gap-2">
                        <h2 className="font-bold text-lg tracking-wider text-white uppercase leading-tight">CARE GENERAL HOSPITAL</h2>
                        <Settings className="text-white hover:text-gray-300 cursor-pointer w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 md:static md:translate-y-0" />
                    </div>
                </div>
            )}
        </div>
    );
};

Sidebar.Item = ({ 
  icon, 
  label, 
  value,
  onClick 
}: { 
  icon?: React.ReactNode; 
  label: string; 
  value: string;
  onClick?: () => void;
}) => {
  const context = useContext(SidebarContext);
  if (!context) throw new Error('Sidebar.Item must be used within Sidebar');
  
  const { activeItem, setActiveItem, expanded, setMobileOpen } = context;
  const isActive = activeItem === value;

  return (
    <button
      onClick={() => {
        setActiveItem(value);
        if (onClick) onClick();
        // Close mobile menu on sorting/navigation
        if (window.innerWidth < 768) {
             setMobileOpen(false);
        }
      }}
      className={`w-full p-4 flex items-center gap-4 text-left transition-all border-b border-gray-600 ${
        isActive 
          ? 'bg-[#444444] text-white font-semibold' 
          : 'text-white hover:bg-[#444444]/50'
      }`}
      title={!expanded ? label : undefined}
    >
      {/* Icon placeholder logic to match screenshot spacing if no icon provided */}
      <span className={`text-xl ${isActive ? 'text-white' : 'text-gray-200'}`}>
          {icon ? icon : <div className="w-5" />} 
      </span>
      
      {expanded && <span className="text-base font-medium tracking-wide">{label}</span>}
    </button>
  );
};
