import { Plus, MoreVertical, Play, Pause, Eye, Edit, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useState } from 'react';
import { toast } from 'sonner';

interface Campaign {
  id: number;
  name: string;
  platform: string;
  budget: string;
  spent: string;
  startDate: string;
  endDate: string;
  status: 'running' | 'paused' | 'completed';
  impressions: number;
  clicks: number;
  conversions: number;
  description?: string;
}

const initialCampaigns: Campaign[] = [
  {
    id: 1,
    name: 'Black Friday 2024',
    platform: 'Google Ads',
    budget: '50.000.000 ₫',
    spent: '38.200.000 ₫',
    startDate: '01/11/2024',
    endDate: '30/11/2024',
    status: 'running',
    impressions: 125000,
    clicks: 8500,
    conversions: 650,
    description: 'Chiến dịch quảng cáo Black Friday trên Google Ads nhắm mục tiêu khách hàng mua sắm dịp lễ.',
  },
  {
    id: 2,
    name: 'Tết Nguyên Đán',
    platform: 'Facebook',
    budget: '30.000.000 ₫',
    spent: '22.500.000 ₫',
    startDate: '15/01/2025',
    endDate: '28/02/2025',
    status: 'running',
    impressions: 98000,
    clicks: 6200,
    conversions: 480,
    description: 'Chiến dịch quảng bá sản phẩm dịp Tết Nguyên Đán trên Facebook.',
  },
  {
    id: 3,
    name: 'Khuyến mãi mùa thu',
    platform: 'Instagram',
    budget: '20.000.000 ₫',
    spent: '15.800.000 ₫',
    startDate: '01/09/2024',
    endDate: '30/09/2024',
    status: 'paused',
    impressions: 75000,
    clicks: 4500,
    conversions: 320,
    description: 'Chương trình khuyến mãi mùa thu trên Instagram.',
  },
  {
    id: 4,
    name: 'Summer Sale',
    platform: 'TikTok',
    budget: '15.000.000 ₫',
    spent: '15.000.000 ₫',
    startDate: '01/06/2024',
    endDate: '31/08/2024',
    status: 'completed',
    impressions: 180000,
    clicks: 12000,
    conversions: 890,
    description: 'Chiến dịch giảm giá mùa hè trên TikTok.',
  },
  {
    id: 5,
    name: 'Sản phẩm mới 2024',
    platform: 'Google Ads',
    budget: '40.000.000 ₫',
    spent: '28.600.000 ₫',
    startDate: '01/10/2024',
    endDate: '31/12/2024',
    status: 'running',
    impressions: 110000,
    clicks: 7200,
    conversions: 540,
    description: 'Quảng bá dòng sản phẩm mới ra mắt năm 2024.',
  },
];

export function Campaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [filter, setFilter] = useState<'all' | 'running' | 'paused' | 'completed'>('all');
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    platform: '',
    budget: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const filteredCampaigns = campaigns.filter(
    (campaign) => filter === 'all' || campaign.status === filter
  );

  const handleViewDetails = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setViewDialogOpen(true);
  };

  const handleToggleStatus = (campaign: Campaign) => {
    const newStatus = campaign.status === 'running' ? 'paused' : 'running';
    setCampaigns(campaigns.map(c => 
      c.id === campaign.id ? { ...c, status: newStatus } : c
    ));
    toast.success(
      newStatus === 'running' 
        ? `Chiến dịch "${campaign.name}" đã được chạy lại` 
        : `Chiến dịch "${campaign.name}" đã được tạm dừng`
    );
  };

  const handleEdit = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setFormData({
      name: campaign.name,
      platform: campaign.platform,
      budget: campaign.budget,
      startDate: campaign.startDate,
      endDate: campaign.endDate,
      description: campaign.description || '',
    });
    setEditDialogOpen(true);
  };

  const handleDelete = (campaign: Campaign) => {
    if (confirm(`Bạn có chắc muốn xóa chiến dịch "${campaign.name}"?`)) {
      setCampaigns(campaigns.filter(c => c.id !== campaign.id));
      toast.success(`Chiến dịch "${campaign.name}" đã được xóa`);
    }
  };

  const handleCreateCampaign = () => {
    const newCampaign: Campaign = {
      id: Math.max(...campaigns.map(c => c.id)) + 1,
      name: formData.name,
      platform: formData.platform,
      budget: formData.budget,
      spent: '0 ₫',
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: 'running',
      impressions: 0,
      clicks: 0,
      conversions: 0,
      description: formData.description,
    };
    setCampaigns([...campaigns, newCampaign]);
    setCreateDialogOpen(false);
    setFormData({ name: '', platform: '', budget: '', startDate: '', endDate: '', description: '' });
    toast.success(`Chiến dịch "${newCampaign.name}" đã được tạo thành công`);
  };

  const handleUpdateCampaign = () => {
    if (!selectedCampaign) return;
    setCampaigns(campaigns.map(c =>
      c.id === selectedCampaign.id
        ? { ...c, ...formData }
        : c
    ));
    setEditDialogOpen(false);
    toast.success(`Chiến dịch "${formData.name}" đã được cập nhật`);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      running: { className: 'bg-green-100 text-green-700 hover:bg-green-100 border-0', label: 'Đang chạy' },
      paused: { className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-0', label: 'Tạm dừng' },
      completed: { className: 'bg-gray-100 text-gray-700 hover:bg-gray-100 border-0', label: 'Hoàn thành' },
    };
    const variant = variants[status as keyof typeof variants];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const getPlatformBadge = (platform: string) => {
    const colors = {
      'Google Ads': 'bg-blue-100 text-blue-700 border-0',
      'Facebook': 'bg-blue-100 text-blue-700 border-0',
      'Instagram': 'bg-pink-100 text-pink-700 border-0',
      'TikTok': 'bg-purple-100 text-purple-700 border-0',
    };
    return (
      <Badge variant="secondary" className={colors[platform as keyof typeof colors]}>
        {platform}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Chiến dịch</h1>
          <p className="text-muted-foreground">Quản lý tất cả chiến dịch quảng cáo</p>
        </div>
        <Button 
          className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
          onClick={() => setCreateDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Tạo chiến dịch mới
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          Tất cả
        </Button>
        <Button
          variant={filter === 'running' ? 'default' : 'outline'}
          onClick={() => setFilter('running')}
        >
          Đang chạy
        </Button>
        <Button
          variant={filter === 'paused' ? 'default' : 'outline'}
          onClick={() => setFilter('paused')}
        >
          Tạm dừng
        </Button>
        <Button
          variant={filter === 'completed' ? 'default' : 'outline'}
          onClick={() => setFilter('completed')}
        >
          Hoàn thành
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tên chiến dịch</TableHead>
              <TableHead>Nền tảng</TableHead>
              <TableHead>Ngân sách</TableHead>
              <TableHead>Chi tiêu</TableHead>
              <TableHead>Ngày</TableHead>
              <TableHead>Hiệu suất</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell>
                  <div>
                    <div>{campaign.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {campaign.impressions.toLocaleString()} hiển thị
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getPlatformBadge(campaign.platform)}</TableCell>
                <TableCell>{campaign.budget}</TableCell>
                <TableCell>{campaign.spent}</TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{campaign.startDate}</div>
                    <div className="text-muted-foreground">{campaign.endDate}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{campaign.clicks.toLocaleString()} clicks</div>
                    <div className="text-muted-foreground">{campaign.conversions} chuyển đổi</div>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleViewDetails(campaign)}>
                        <Eye className="w-4 h-4 mr-2" />
                        Xem chi tiết
                      </DropdownMenuItem>
                      {campaign.status !== 'completed' && (
                        <DropdownMenuItem onClick={() => handleToggleStatus(campaign)}>
                          {campaign.status === 'running' ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Tạm dừng
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Chạy lại
                            </>
                          )}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleEdit(campaign)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Chỉnh sửa
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDelete(campaign)}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Xóa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* View Campaign Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi tiết chiến dịch</DialogTitle>
            <DialogDescription>
              Thông tin chi tiết về chiến dịch quảng cáo
            </DialogDescription>
          </DialogHeader>
          {selectedCampaign && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Tên chiến dịch</Label>
                  <p>{selectedCampaign.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Nền tảng</Label>
                  <div className="mt-1">{getPlatformBadge(selectedCampaign.platform)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Ngân sách</Label>
                  <p>{selectedCampaign.budget}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Chi tiêu</Label>
                  <p>{selectedCampaign.spent}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Ngày bắt đầu</Label>
                  <p>{selectedCampaign.startDate}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Ngày kết thúc</Label>
                  <p>{selectedCampaign.endDate}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Trạng thái</Label>
                  <div className="mt-1">{getStatusBadge(selectedCampaign.status)}</div>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <Label className="text-muted-foreground">Mô tả</Label>
                <p className="mt-1">{selectedCampaign.description}</p>
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="mb-3">Hiệu suất</h4>
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm">Hiển thị</p>
                    <p className="text-xl">{selectedCampaign.impressions.toLocaleString()}</p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm">Click</p>
                    <p className="text-xl">{selectedCampaign.clicks.toLocaleString()}</p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm">Chuyển đổi</p>
                    <p className="text-xl">{selectedCampaign.conversions}</p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm">CTR</p>
                    <p className="text-xl">
                      {((selectedCampaign.clicks / selectedCampaign.impressions) * 100).toFixed(2)}%
                    </p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm">Tỷ lệ chuyển đổi</p>
                    <p className="text-xl">
                      {((selectedCampaign.conversions / selectedCampaign.clicks) * 100).toFixed(2)}%
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              Đóng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Campaign Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tạo chiến dịch mới</DialogTitle>
            <DialogDescription>
              Điền thông tin để tạo chiến dịch quảng cáo mới
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Tên chiến dịch</Label>
                <Input
                  placeholder="Nhập tên chiến dịch"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Nền tảng</Label>
                <Select
                  value={formData.platform}
                  onValueChange={(value: string) => setFormData({ ...formData, platform: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn nền tảng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Google Ads">Google Ads</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Ngân sách</Label>
                <Input
                  placeholder="VD: 50.000.000 ₫"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Ngày bắt đầu</Label>
                  <Input
                    placeholder="DD/MM/YYYY"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Ngày kết thúc</Label>
                  <Input
                    placeholder="DD/MM/YYYY"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div>
              <Label>Mô tả</Label>
              <Textarea
                placeholder="Nhập mô tả chiến dịch"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleCreateCampaign}
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
              disabled={!formData.name || !formData.platform || !formData.budget}
            >
              Tạo chiến dịch
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Campaign Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa chiến dịch</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin chiến dịch quảng cáo
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Tên chiến dịch</Label>
                <Input
                  placeholder="Nhập tên chiến dịch"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Nền tảng</Label>
                <Select
                  value={formData.platform}
                  onValueChange={(value: string) => setFormData({ ...formData, platform: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn nền tảng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Google Ads">Google Ads</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Ngân sách</Label>
                <Input
                  placeholder="VD: 50.000.000 ₫"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Ngày bắt đầu</Label>
                  <Input
                    placeholder="DD/MM/YYYY"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Ngày kết thúc</Label>
                  <Input
                    placeholder="DD/MM/YYYY"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div>
              <Label>Mô tả</Label>
              <Textarea
                placeholder="Nhập mô tả chiến dịch"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleUpdateCampaign}
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
            >
              Cập nhật
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
