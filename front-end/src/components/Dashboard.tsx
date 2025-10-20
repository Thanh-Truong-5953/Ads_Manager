import { Eye, MousePointer, TrendingUp, DollarSign, Target, ArrowUpRight } from 'lucide-react';
import { StatCard } from './StatCard';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { date: '01/10', impressions: 45000, clicks: 3200, conversions: 280 },
  { date: '05/10', impressions: 52000, clicks: 3800, conversions: 320 },
  { date: '10/10', impressions: 48000, clicks: 3500, conversions: 290 },
  { date: '15/10', impressions: 61000, clicks: 4200, conversions: 380 },
  { date: '20/10', impressions: 58000, clicks: 4000, conversions: 350 },
];

const activeCampaigns = [
  { id: 1, name: 'Black Friday 2024', platform: 'Google Ads', budget: '50.000.000 ₫', spent: '38.200.000 ₫', status: 'Đang chạy', performance: 92 },
  { id: 2, name: 'Tết Nguyên Đán', platform: 'Facebook', budget: '30.000.000 ₫', spent: '22.500.000 ₫', status: 'Đang chạy', performance: 88 },
  { id: 3, name: 'Khuyến mãi mùa thu', platform: 'Instagram', budget: '20.000.000 ₫', spent: '15.800.000 ₫', status: 'Đang chạy', performance: 76 },
];

const recentActivity = [
  { id: 1, action: 'Chiến dịch mới được tạo', campaign: 'Black Friday 2024', time: '2 giờ trước' },
  { id: 2, action: 'Ngân sách được cập nhật', campaign: 'Tết Nguyên Đán', time: '5 giờ trước' },
  { id: 3, action: 'Chiến dịch được tạm dừng', campaign: 'Summer Sale', time: '1 ngày trước' },
  { id: 4, action: 'Báo cáo mới được tạo', campaign: 'Q3 Performance', time: '2 ngày trước' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground">Tổng quan hiệu suất quảng cáo của bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Tổng hiển thị"
          value="264.000"
          change="+12.5% so với tháng trước"
          changeType="positive"
          icon={Eye}
          iconColor="bg-blue-500"
        />
        <StatCard
          title="Tổng click"
          value="18.700"
          change="+8.3% so với tháng trước"
          changeType="positive"
          icon={MousePointer}
          iconColor="bg-teal-500"
        />
        <StatCard
          title="CTR"
          value="7.08%"
          change="+2.1% so với tháng trước"
          changeType="positive"
          icon={TrendingUp}
          iconColor="bg-purple-500"
        />
        <StatCard
          title="CPC trung bình"
          value="12.500 ₫"
          change="-5.2% so với tháng trước"
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-green-500"
        />
        <StatCard
          title="Chuyển đổi"
          value="1.620"
          change="+15.8% so với tháng trước"
          changeType="positive"
          icon={Target}
          iconColor="bg-orange-500"
        />
        <StatCard
          title="ROI"
          value="285%"
          change="+18.2% so với tháng trước"
          changeType="positive"
          icon={ArrowUpRight}
          iconColor="bg-pink-500"
        />
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Hiệu suất theo thời gian</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Area type="monotone" dataKey="impressions" stroke="#3b82f6" fillOpacity={1} fill="url(#colorImpressions)" />
            <Area type="monotone" dataKey="clicks" stroke="#14b8a6" fillOpacity={1} fill="url(#colorClicks)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Chiến dịch đang hoạt động</h3>
            <Badge variant="secondary">{activeCampaigns.length} chiến dịch</Badge>
          </div>
          <div className="space-y-4">
            {activeCampaigns.map((campaign) => (
              <div key={campaign.id} className="p-4 bg-accent/30 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4>{campaign.name}</h4>
                    <p className="text-sm text-muted-foreground">{campaign.platform}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0">
                    {campaign.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Chi tiêu: {campaign.spent}</span>
                  <span className="text-muted-foreground">Ngân sách: {campaign.budget}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
                    style={{ width: `${campaign.performance}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Hoạt động gần đây</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.campaign}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
