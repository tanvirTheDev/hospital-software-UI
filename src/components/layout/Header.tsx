import { Button } from '@/components/ui/button';
import { Mail, Menu, Settings, User } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
    return (
        <header className="h-16 bg-[#3b82f6] flex items-center justify-between px-4 shadow-sm sticky top-0 z-30">
            {/* Left: Menu Toggle */}
            <div className="flex items-center">
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onMenuClick}
                    className="text-white hover:bg-blue-500/50 hover:text-white"
                 >
                    <Menu className="h-8 w-8" />
                 </Button>
            </div>

            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-6 text-white mr-2">
                <span className="text-sm font-semibold hidden sm:inline-block">Active Session 0</span>
                
                <div className="relative cursor-pointer hover:opacity-80 transition-opacity">
                    <Mail className="h-6 w-6" />
                    <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-[#3b82f6]">
                        0
                    </span>
                </div>

                <Settings className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" />
                
                <User className="h-8 w-8 cursor-pointer hover:opacity-80 transition-opacity" />
            </div>
        </header>
    );
};
