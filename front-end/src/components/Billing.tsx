import { CreditCard, Download, Plus, Check } from 'lucide-react';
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

const transactions = [
  {
    id: 1,
    date: '15/10/2024',
    description: 'Thanh toán chiến dịch Black Friday 2024',
    amount: '15.000.000 ₫',
    status: 'completed',
    method: 'Visa ****1234',
  },
  {
    id: 2,
    date: '10/10/2024',
    description: 'Thanh toán chiến dịch Tết Nguyên Đán',
    amount: '8.500.000 ₫',
    status: 'completed',
    method: 'Mastercard ****5678',
  },
  {
    id: 3,
    date: '05/10/2024',
    description: 'Thanh toán chiến dịch Khuyến mãi mùa thu',
    amount: '6.200.000 ₫',
    status: 'completed',
    method: 'Visa ****1234',
  },
  {
    id: 4,
    date: '01/10/2024',
    description: 'Thanh toán chiến dịch Sản phẩm mới 2024',
    amount: '12.800.000 ₫',
    status: 'pending',
    method: 'Chuyển khoản',
  },
  {
    id: 5,
    date: '28/09/2024',
    description: 'Thanh toán chiến dịch Summer Sale',
    amount: '9.500.000 ₫',
    status: 'completed',
    method: 'Visa ****1234',
  },
];

const paymentMethods = [
  {
    id: 1,
    type: 'Visa',
    number: '****1234',
    expiry: '12/25',
    isDefault: true,
  },
  {
    id: 2,
    type: 'Mastercard',
    number: '****5678',
    expiry: '08/26',
    isDefault: false,
  },
];

export function Billing() {
  const getStatusBadge = (status: string) => {
    if (status === 'completed') {
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0">Hoàn thành</Badge>;
    }
    return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-0">Đang chờ</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Thanh toán</h1>
        <p className="text-muted-foreground">Quản lý hóa đơn và phương thức thanh toán</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Tổng chi tiêu tháng này</p>
          <h3 className="text-2xl mb-2">89.300.000 ₫</h3>
          <p className="text-sm text-red-600">+22.1% so với tháng trước</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Số dư tài khoản</p>
          <h3 className="text-2xl mb-2">25.500.000 ₫</h3>
          <Button variant="outline" size="sm" className="mt-2">
            Nạp tiền
          </Button>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm mb-1">Hóa đơn đang chờ</p>
          <h3 className="text-2xl mb-2">1</h3>
          <p className="text-sm text-yellow-600">12.800.000 ₫</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Phương thức thanh toán</h3>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Thêm thẻ
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className="p-4 border-2 border-border rounded-lg hover:border-blue-500 transition-colors relative"
            >
              {method.isDefault && (
                <Badge className="absolute top-2 right-2 bg-blue-100 text-blue-700 hover:bg-blue-100 border-0">
                  <Check className="w-3 h-3 mr-1" />
                  Mặc định
                </Badge>
              )}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4>{method.type}</h4>
                  <p className="text-sm text-muted-foreground">{method.number}</p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Hết hạn: {method.expiry}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3>Lịch sử giao dịch</h3>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Xuất file
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ngày</TableHead>
              <TableHead>Mô tả</TableHead>
              <TableHead>Phương thức</TableHead>
              <TableHead>Số tiền</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>{transaction.date}</TableCell>
                <TableCell>{transaction.description}</TableCell>
                <TableCell>{transaction.method}</TableCell>
                <TableCell>{transaction.amount}</TableCell>
                <TableCell>{getStatusBadge(transaction.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
