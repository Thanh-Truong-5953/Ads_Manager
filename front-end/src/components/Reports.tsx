import { Download, Share2, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const channelData = [
  { name: 'Google Ads', impressions: 125000, clicks: 8500, conversions: 650, spent: 38200000 },
  { name: 'Facebook', impressions: 98000, clicks: 6200, conversions: 480, spent: 22500000 },
  { name: 'Instagram', impressions: 75000, clicks: 4500, conversions: 320, spent: 15800000 },
  { name: 'TikTok', impressions: 64000, clicks: 4100, conversions: 290, spent: 12800000 },
];

const deviceData = [
  { name: 'Di động', value: 58, color: '#3b82f6' },
  { name: 'Máy tính', value: 32, color: '#14b8a6' },
  { name: 'Máy tính bảng', value: 10, color: '#a855f7' },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Báo cáo</h1>
          <p className="text-muted-foreground">Phân tích chi tiết hiệu suất quảng cáo</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Tháng này
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Chia sẻ
          </Button>
          <Button className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Tổng hiển thị</p>
          <h3 className="text-2xl">362.000</h3>
          <p className="text-sm text-green-600 mt-1">+12.5% so với tháng trước</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Tổng click</p>
          <h3 className="text-2xl">23.300</h3>
          <p className="text-sm text-green-600 mt-1">+8.3% so với tháng trước</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Tổng chuyển đổi</p>
          <h3 className="text-2xl">1.740</h3>
          <p className="text-sm text-green-600 mt-1">+15.8% so với tháng trước</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Tổng chi tiêu</p>
          <h3 className="text-2xl">89,3 triệu ₫</h3>
          <p className="text-sm text-red-600 mt-1">+22.1% so với tháng trước</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Hiệu suất theo kênh</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Legend />
            <Bar dataKey="impressions" name="Hiển thị" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="clicks" name="Click" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="conversions" name="Chuyển đổi" fill="#a855f7" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="mb-4">Phân bổ theo thiết bị</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Chi tiết theo kênh</h3>
          <div className="space-y-4">
            {channelData.map((channel) => {
              const ctr = ((channel.clicks / channel.impressions) * 100).toFixed(2);
              const cpc = (channel.spent / channel.clicks).toFixed(0);
              
              return (
                <div key={channel.name} className="p-4 bg-accent/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4>{channel.name}</h4>
                    <span className="text-sm text-muted-foreground">CTR: {ctr}%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Click: </span>
                      <span>{channel.clicks.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">CPC: </span>
                      <span>{parseInt(cpc).toLocaleString()} ₫</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Chuyển đổi: </span>
                      <span>{channel.conversions}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Chi tiêu: </span>
                      <span>{(channel.spent / 1000000).toFixed(1)}M ₫</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
