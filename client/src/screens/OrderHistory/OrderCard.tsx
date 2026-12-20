import { Order, OrderStatus } from '@/shared/mockData';
import { useAppStore } from '@/shared/useAppStore';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './OrderHistory.styles';

const STATUS_CONFIG: Record<string, { label: string; bgColor: string; textColor: string }> = {
  PENDING: { label: 'Chờ xác nhận', bgColor: '#FEF3C7', textColor: '#D97706' },
  SHIPPING: { label: 'Đang giao hàng', bgColor: '#DBEAFE', textColor: '#2563EB' },
  COMPLETED: { label: 'Hoàn thành', bgColor: '#DEF7EC', textColor: '#03543F' },
  CANCELLED: { label: 'Đã hủy', bgColor: '#FEE2E2', textColor: '#DC2626' },
};

interface OrderCardProps {
  item: Order;
  isShopMode: boolean;
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

export function OrderCard({ item, isShopMode, onUpdateStatus }: OrderCardProps) {
  const products = useAppStore((s) => s.products);
  const statusStyle = STATUS_CONFIG[item.status] || {
    label: item.status,
    bgColor: '#EDF2F7',
    textColor: '#4A5568',
  };

  const formatPrice = (price: number) => price.toLocaleString('vi-VN') + ' đ';

  const getProductName = (productId: string) =>
    products.find((p) => p.id === productId)?.name || 'Sản phẩm không xác định';

  const handleConfirmCancel = () => {
    Alert.alert('Hủy đơn hàng', 'Bạn có chắc chắn muốn hủy đơn hàng này không?', [
      { text: 'Không', style: 'cancel' },
      {
        text: 'Hủy đơn',
        style: 'destructive',
        onPress: () => onUpdateStatus(item.id, 'CANCELLED'),
      },
    ]);
  };

  const renderActionButtons = () => {
    if (item.status === 'PENDING') {
      return (
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={handleConfirmCancel}>
            <Text style={styles.cancelBtnText}>{isShopMode ? 'Từ chối' : 'Hủy đơn hàng'}</Text>
          </TouchableOpacity>

          {isShopMode && (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => onUpdateStatus(item.id, 'SHIPPING')}
            >
              <Text style={styles.primaryBtnText}>Duyệt & Giao hàng</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }

    if (item.status === 'SHIPPING') {
      return (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.primaryBtn, isShopMode && { backgroundColor: '#059669' }]}
            onPress={() => onUpdateStatus(item.id, 'COMPLETED')}
          >
            <Text style={styles.primaryBtnText}>
              {isShopMode ? 'Xác nhận hoàn tất' : 'Đã nhận được hàng'}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.orderCard}>
      <View style={styles.cardHeader}>
        <Text style={[styles.orderId, { flex: 1, marginRight: 8 }]} numberOfLines={1}>
          Mã đơn: #{item.id.slice(0, 16).toUpperCase()}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: statusStyle.bgColor }]}>
          <Text style={[styles.statusText, { color: statusStyle.textColor }]}>
            {statusStyle.label}
          </Text>
        </View>
      </View>

      <Text style={styles.orderDate}>
        Ngày đặt: {item.orderDate} • {item.paymentMethod}
      </Text>

      <View style={styles.divider} />

      <View style={styles.itemsList}>
        {item.items.map((orderItem) => (
          <View key={orderItem.id} style={styles.itemRow}>
            <Text style={styles.itemName} numberOfLines={1}>
              {getProductName(orderItem.productId)} (Size: {orderItem.size}) x{orderItem.quantity}
            </Text>
            <Text style={styles.itemPrice}>
              {formatPrice(orderItem.price * orderItem.quantity)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      <View style={styles.cardFooter}>
        <Text style={styles.totalLabel}>Tổng thanh toán:</Text>
        <Text style={styles.totalAmount}>{formatPrice(item.totalAmount)}</Text>
      </View>

      {renderActionButtons()}
    </View>
  );
}
