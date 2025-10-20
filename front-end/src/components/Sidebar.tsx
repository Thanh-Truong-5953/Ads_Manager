import { LayoutDashboard, Megaphone, BarChart3, Users, CreditCard } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Chiến dịch', icon: Megaphone },
    { id: 'reports', label: 'Báo cáo', icon: BarChart3 },
    { id: 'clients', label: 'Khách hàng', icon: Users },
    { id: 'billing', label: 'Thanh toán', icon: CreditCard },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r border-border flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-foreground">AdManager Pro</span>
        </div>
      </div>
      
      <nav className="flex-1 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-blue-50 to-teal-50 text-blue-600'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
