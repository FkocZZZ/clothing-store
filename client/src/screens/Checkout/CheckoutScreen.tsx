import { PaymentMethod } from '@/shared/mockData';
import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckoutStyles as s } from './Checkout.styles';

const PAYMENT_OPTIONS: { id: PaymentMethod; title: string; desc: string }[] = [
  { id: 'COD', title: 'Thanh toán khi nhận hàng (COD)', desc: 'Trả tiền mặt trực tiếp cho shipper' },
  { id: 'VIETQR', title: 'Chuyển khoản qua VietQR', desc: 'Quét mã QR ngân hàng nhanh chóng' },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, placeOrder,shippingInfo, isLoading } = useAppStore();

  const [form, setForm] = useState({
    customerName: shippingInfo?.customerName || '',
    phone: shippingInfo?.phone || '',
    address: shippingInfo?.address || '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');

  const { totalItems, totalAmount } = useMemo(() => {
    return cart.reduce(
      (acc, item) => ({
        totalItems: acc.totalItems + item.quantity,
        totalAmount: acc.totalAmount + item.price * item.quantity,
      }),
      { totalItems: 0, totalAmount: 0 }
    );
  }, [cart]);

    useEffect(() => {
    if (shippingInfo && (shippingInfo.customerName || shippingInfo.phone || shippingInfo.address)) {
      setForm({
        customerName: shippingInfo.customerName,
        phone: shippingInfo.phone,
        address: shippingInfo.address,
      });
    }
  }, [shippingInfo]);
  const formatPrice = (price: number) => price.toLocaleString('vi-VN') + ' đ';

  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      Alert.alert('Giỏ hàng trống', 'Không có sản phẩm nào để đặt hàng.');
      return;
    }

    if (!form.customerName.trim() || !form.phone.trim() || !form.address.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng.'
      );
      return;
    }

    Alert.alert(
      'Xác nhận đặt hàng',
      `Bạn chắc chắn muốn đặt đơn hàng này với phương thức thanh toán ${paymentMethod}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: async () => {
            try {
              const orderDate = new Date().toLocaleDateString('vi-VN');

              await placeOrder({
                customerName: form.customerName.trim(),
                phone: form.phone.trim(),
                address: form.address.trim(),
                paymentMethod,
                totalAmount,
                orderDate,
                items: cart.map((c) => ({
                  productId: c.productId,
                  size: c.size,
                  quantity: c.quantity,
                  price: c.price,
                })),
              });

              Alert.alert(
                'Đặt hàng thành công!',
                `Đơn hàng ngày ${orderDate} của bạn đã được ghi nhận.`,
                [{ text: 'Xem đơn hàng', onPress: () => router.replace('/order-history') }]
              );
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể đặt hàng lúc này. Vui lòng kiểm tra kết nối server.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <TouchableOpacity style={s.iconBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A202C" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Thông Tin Thanh Toán</Text>
        <View style={{ width: 32 }} />
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.formContainer}>
          <Text style={s.sectionTitle}>Địa chỉ nhận hàng</Text>

          <View style={s.inputGroup}>
            <Text style={s.label}>Họ và tên *</Text>
            <TextInput
              style={s.input}
              placeholder="Ví dụ: Nguyễn Văn A"
              value={form.customerName}
              onChangeText={(text) => setForm((prev) => ({ ...prev, customerName: text }))}
            />
          </View>

          <View style={s.inputGroup}>
            <Text style={s.label}>Số điện thoại *</Text>
            <TextInput
              style={s.input}
              placeholder="Ví dụ: 0901234567"
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(text) => setForm((prev) => ({ ...prev, phone: text }))}
            />
          </View>

          <View style={s.inputGroup}>
            <Text style={s.label}>Địa chỉ giao hàng *</Text>
            <TextInput
              style={[s.input, s.textArea]}
              placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
              multiline
              numberOfLines={3}
              value={form.address}
              onChangeText={(text) => setForm((prev) => ({ ...prev, address: text }))}
            />
          </View>

          <Text style={[s.sectionTitle, { marginTop: 12 }]}>Phương thức thanh toán</Text>

          {PAYMENT_OPTIONS.map((option) => {
            const isSelected = paymentMethod === option.id;
            return (
              <TouchableOpacity
                key={option.id}
                style={[s.paymentOption, isSelected && s.paymentOptionActive]}
                onPress={() => setPaymentMethod(option.id)}
              >
                <Ionicons
                  name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={22}
                  color={isSelected ? '#2563EB' : '#718096'}
                />
                <View style={s.paymentTextBox}>
                  <Text style={s.paymentTitle}>{option.title}</Text>
                  <Text style={s.paymentDesc}>{option.desc}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          {paymentMethod === 'VIETQR' && (
            <View style={s.qrBox}>
              <Text style={s.qrTitle}>Quét mã QR để thanh toán</Text>
              <Image
                source={require('@/assets/images/qr-code.png')}
                style={s.qrImage}
                resizeMode="contain"
              />
              <Text style={s.qrNote}>Quét mã bằng camera điện thoại để xác nhận giao dịch</Text>
            </View>
          )}

          <Text style={[s.sectionTitle, { marginTop: 16 }]}>Tóm tắt đơn hàng</Text>
          <View style={s.summaryBox}>
            <View style={s.summaryRow}>
              <Text style={s.summaryLabel}>Số lượng sản phẩm:</Text>
              <Text style={s.summaryValue}>{totalItems} món</Text>
            </View>
            <View style={s.divider} />
            <View style={s.summaryRow}>
              <Text style={s.summaryTotalLabel}>Tổng thanh toán:</Text>
              <Text style={s.summaryTotalValue}>{formatPrice(totalAmount)}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={s.footer}>
        <TouchableOpacity style={s.submitBtn} onPress={handleConfirmOrder} disabled={isLoading}>
          <Text style={s.submitText}>
            {isLoading ? 'Đang xử lý...' : `Xác nhận đặt hàng (${formatPrice(totalAmount)})`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
