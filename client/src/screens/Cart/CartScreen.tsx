import { CartItem } from '@/shared/mockData';
import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Alert, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartStyles as s } from './Cart.styles';

export default function CartScreen() {
  const router = useRouter();
  const { cart, updateCartQty, removeFromCart } = useAppStore();

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const formatPrice = (price: number) => price.toLocaleString('vi-VN') + ' đ';

  const confirmRemoveItem = (target: CartItem) => {
    Alert.alert('Xóa sản phẩm', `Xóa "${target.name}" (Size: ${target.size}) khỏi giỏ hàng?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => removeFromCart(target.productId, target.size),
      },
    ]);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={s.cartCard}>
      <Image source={{ uri: item.image }} style={s.itemImage} />

      <View style={s.itemInfo}>
        <Text style={s.itemName} numberOfLines={1}>{item.name}</Text>
        <Text style={s.itemSize}>Size: {item.size}</Text>
        <Text style={s.itemPrice}>{formatPrice(item.price)}</Text>

        <View style={s.quantityRow}>
          <TouchableOpacity style={s.qtyBtn} onPress={() => updateCartQty(item.productId, item.size, -1)}>
            <Ionicons name="remove" size={16} color="#1A202C" />
          </TouchableOpacity>
          <Text style={s.qtyText}>{item.quantity}</Text>
          <TouchableOpacity style={s.qtyBtn} onPress={() => updateCartQty(item.productId, item.size, 1)}>
            <Ionicons name="add" size={16} color="#1A202C" />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={s.deleteBtn} onPress={() => confirmRemoveItem(item)}>
        <Ionicons name="trash-outline" size={20} color="#E53E3E" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <TouchableOpacity style={s.iconBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A202C" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Giỏ Hàng ({cart.length})</Text>
        <View style={{ width: 32 }} />
      </View>

      <FlatList
        data={cart}
        keyExtractor={(item) => `${item.productId}_${item.size}`}
        renderItem={renderCartItem}
        contentContainerStyle={s.listContent}
        ListEmptyComponent={
          <View style={s.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color="#CBD5E0" />
            <Text style={s.emptyText}>Giỏ hàng của bạn đang trống</Text>
            <TouchableOpacity style={s.shopNowBtn} onPress={() => router.replace('/')}>
              <Text style={s.shopNowText}>Tiếp tục mua sắm</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {cart.length > 0 && (
        <View style={s.footer}>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Tổng thanh toán:</Text>
            <Text style={s.totalValue}>{formatPrice(totalAmount)}</Text>
          </View>

          <TouchableOpacity style={s.checkoutBtn} onPress={() => router.push('/checkout')}>
            <Text style={s.checkoutText}>Tiến hành đặt hàng (Checkout)</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
