import { Plus, Mail, Phone, Building2, MoreVertical, Eye, Edit, Trash2, MapPin, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';
import { toast } from 'sonner';

interface Client {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  activeCampaigns: number;
  totalSpent: string;
  lastActivity: string;
  avatar: string;
  address?: string;
  website?: string;
  notes?: string;
  joinedDate?: string;
}

const initialClients: Client[] = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    company: 'ABC Technology',
    email: 'an.nguyen@abc.com',
    phone: '0912 345 678',
    activeCampaigns: 3,
    totalSpent: '125.000.000 ₫',
    lastActivity: '2 giờ trước',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    address: '123 Đường Lê Lợi, Quận 1, TP.HCM',
    website: 'https://abc-tech.com',
    notes: 'Khách hàng tiềm năng, quan tâm đến giải pháp công nghệ.',
    joinedDate: '15/03/2024',
  },
  {
    id: 2,
    name: 'Trần Thị Bình',
    company: 'Fashion Store XYZ',
    email: 'binh.tran@xyz.com',
    phone: '0923 456 789',
    activeCampaigns: 2,
    totalSpent: '85.000.000 ₫',
    lastActivity: '5 giờ trước',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    address: '456 Nguyễn Huệ, Quận 1, TP.HCM',
    website: 'https://fashion-xyz.com',
    notes: 'Chuyên về thời trang cao cấp.',
    joinedDate: '20/04/2024',
  },
  {
    id: 3,
    name: 'Lê Hoàng Cường',
    company: 'Food & Beverage Co.',
    email: 'cuong.le@fnb.com',
    phone: '0934 567 890',
    activeCampaigns: 4,
    totalSpent: '210.000.000 ₫',
    lastActivity: '1 ngày trước',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    address: '789 Hai Bà Trưng, Quận 3, TP.HCM',
    website: 'https://fnb-co.com',
    notes: 'Chuỗi nhà hàng và quán cafe.',
    joinedDate: '10/02/2024',
  },
  {
    id: 4,
    name: 'Phạm Mai Dung',
    company: 'Beauty Cosmetics',
    email: 'dung.pham@beauty.com',
    phone: '0945 678 901',
    activeCampaigns: 1,
    totalSpent: '45.000.000 ₫',
    lastActivity: '3 giờ trước',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    address: '234 Trần Hưng Đạo, Quận 5, TP.HCM',
    website: 'https://beauty-cosmetics.com',
    notes: 'Sản phẩm mỹ phẩm cao cấp.',
    joinedDate: '05/05/2024',
  },
  {
    id: 5,
    name: 'Hoàng Văn Em',
    company: 'Electronics Store',
    email: 'em.hoang@electronics.com',
    phone: '0956 789 012',
    activeCampaigns: 2,
    totalSpent: '95.000.000 ₫',
    lastActivity: '6 giờ trước',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    address: '567 Võ Văn Tần, Quận 3, TP.HCM',
    website: 'https://electronics-store.com',
    notes: 'Chuyên về thiết bị điện tử.',
    joinedDate: '25/03/2024',
  },
];

const recentCampaigns = [
  { id: 1, name: 'Black Friday 2024', status: 'running', spent: '38.200.000 ₫', startDate: '01/11/2024' },
  { id: 2, name: 'Tết Nguyên Đán', status: 'running', spent: '22.500.000 ₫', startDate: '15/01/2025' },
  { id: 3, name: 'Summer Sale', status: 'completed', spent: '15.000.000 ₫', startDate: '01/06/2024' },
];

export function Clients() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    notes: '',
  });

  const handleViewDetails = (client: Client) => {
    setSelectedClient(client);
    setViewDialogOpen(true);
  };

  const handleEdit = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      name: client.name,
      company: client.company,
      email: client.email,
      phone: client.phone,
      address: client.address || '',
      website: client.website || '',
      notes: client.notes || '',
    });
    setEditDialogOpen(true);
  };

  const handleDelete = (client: Client) => {
    if (confirm(`Bạn có chắc muốn xóa khách hàng "${client.name}"?`)) {
      setClients(clients.filter(c => c.id !== client.id));
      toast.success(`Khách hàng "${client.name}" đã được xóa`);
    }
  };

  const handleCreateClient = () => {
    const newClient: Client = {
      id: Math.max(...clients.map(c => c.id)) + 1,
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      activeCampaigns: 0,
      totalSpent: '0 ₫',
      lastActivity: 'Vừa xong',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      address: formData.address,
      website: formData.website,
      notes: formData.notes,
      joinedDate: new Date().toLocaleDateString('vi-VN'),
    };
    setClients([...clients, newClient]);
    setCreateDialogOpen(false);
    setFormData({ name: '', company: '', email: '', phone: '', address: '', website: '', notes: '' });
    toast.success(`Khách hàng "${newClient.name}" đã được thêm thành công`);
  };

  const handleUpdateClient = () => {
    if (!selectedClient) return;
    setClients(clients.map(c =>
      c.id === selectedClient.id
        ? { ...c, ...formData }
        : c
    ));
    setEditDialogOpen(false);
    toast.success(`Thông tin khách hàng "${formData.name}" đã được cập nhật`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Khách hàng</h1>
          <p className="text-muted-foreground">Quản lý danh sách khách hàng</p>
        </div>
        <Button 
          className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
          onClick={() => setCreateDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Thêm khách hàng
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <Card key={client.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={client.avatar} />
                  <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4>{client.name}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    {client.company}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleViewDetails(client)}>
                    <Eye className="w-4 h-4 mr-2" />
                    Xem chi tiết
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleEdit(client)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Chỉnh sửa
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleDelete(client)}
                    className="text-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Xóa
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>{client.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>{client.phone}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Chiến dịch đang chạy:</span>
                <Badge variant="secondary">{client.activeCampaigns}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tổng chi tiêu:</span>
                <span>{client.totalSpent}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Hoạt động cuối:</span>
                <span>{client.lastActivity}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* View Client Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Chi tiết khách hàng</DialogTitle>
            <DialogDescription>
              Thông tin chi tiết và lịch sử hoạt động của khách hàng
            </DialogDescription>
          </DialogHeader>
          {selectedClient && (
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Thông tin</TabsTrigger>
                <TabsTrigger value="campaigns">Chiến dịch</TabsTrigger>
                <TabsTrigger value="stats">Thống kê</TabsTrigger>
              </TabsList>
              
              <TabsContent value="info" className="space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={selectedClient.avatar} />
                    <AvatarFallback>{selectedClient.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3>{selectedClient.name}</h3>
                    <p className="text-muted-foreground flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      {selectedClient.company}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </Label>
                    <p>{selectedClient.email}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Điện thoại
                    </Label>
                    <p>{selectedClient.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Địa chỉ
                    </Label>
                    <p>{selectedClient.address || 'Chưa cập nhật'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Ngày tham gia
                    </Label>
                    <p>{selectedClient.joinedDate}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Website</Label>
                    <p className="text-blue-600">{selectedClient.website || 'Chưa cập nhật'}</p>
                  </div>
                </div>

                {selectedClient.notes && (
                  <div>
                    <Label className="text-muted-foreground">Ghi chú</Label>
                    <p className="mt-1 text-sm">{selectedClient.notes}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="campaigns" className="space-y-4">
                <div className="space-y-3">
                  {recentCampaigns.map((campaign) => (
                    <Card key={campaign.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4>{campaign.name}</h4>
                          <p className="text-sm text-muted-foreground">Bắt đầu: {campaign.startDate}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">{campaign.spent}</p>
                          <Badge 
                            className={
                              campaign.status === 'running' 
                                ? 'bg-green-100 text-green-700 border-0' 
                                : 'bg-gray-100 text-gray-700 border-0'
                            }
                          >
                            {campaign.status === 'running' ? 'Đang chạy' : 'Hoàn thành'}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="stats" className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm mb-1">Chiến dịch đang chạy</p>
                    <p className="text-2xl">{selectedClient.activeCampaigns}</p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm mb-1">Tổng chi tiêu</p>
                    <p className="text-2xl">{selectedClient.totalSpent}</p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-muted-foreground text-sm mb-1">Hoạt động cuối</p>
                    <p className="text-sm">{selectedClient.lastActivity}</p>
                  </Card>
                </div>

                <Card className="p-4">
                  <h4 className="mb-3">Hoạt động gần đây</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm">Tạo chiến dịch mới "Black Friday 2024"</p>
                        <p className="text-xs text-muted-foreground">2 giờ trước</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm">Thanh toán hóa đơn 15.000.000 ₫</p>
                        <p className="text-xs text-muted-foreground">5 giờ trước</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm">Cập nhật thông tin chiến dịch</p>
                        <p className="text-xs text-muted-foreground">1 ngày trước</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              Đóng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Client Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Thêm khách hàng mới</DialogTitle>
            <DialogDescription>
              Điền thông tin để thêm khách hàng mới vào hệ thống
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Tên khách hàng *</Label>
                <Input
                  placeholder="Nhập tên khách hàng"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Công ty *</Label>
                <Input
                  placeholder="Nhập tên công ty"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div>
                <Label>Email *</Label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Số điện thoại *</Label>
                <Input
                  placeholder="0912 345 678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Địa chỉ</Label>
                <Input
                  placeholder="Nhập địa chỉ"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Website</Label>
                <Input
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Ghi chú</Label>
              <Textarea
                placeholder="Nhập ghi chú về khách hàng"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleCreateClient}
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
              disabled={!formData.name || !formData.company || !formData.email || !formData.phone}
            >
              Thêm khách hàng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Client Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa thông tin khách hàng</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin khách hàng
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Tên khách hàng *</Label>
                <Input
                  placeholder="Nhập tên khách hàng"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Công ty *</Label>
                <Input
                  placeholder="Nhập tên công ty"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div>
                <Label>Email *</Label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Số điện thoại *</Label>
                <Input
                  placeholder="0912 345 678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Địa chỉ</Label>
                <Input
                  placeholder="Nhập địa chỉ"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Website</Label>
                <Input
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Ghi chú</Label>
              <Textarea
                placeholder="Nhập ghi chú về khách hàng"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleUpdateClient}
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
