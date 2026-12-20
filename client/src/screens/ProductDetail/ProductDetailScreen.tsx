import { ProductSize } from '@/shared/mockData';
import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductDetailStyles as s } from './ProductDetail.styles';
import { ProductReviewsSection } from './ProductReviewSection';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Lấy dữ liệu & action từ Store
  const { products, addToCart, deleteProduct, isLoading } = useAppStore();
  const product = products.find((item) => item.id === id);

  const [selectedSize, setSelectedSize] = useState<ProductSize>(product?.sizes[0] || 'M');
  const [ratingSummary, setRatingSummary] = useState({ avg: '0', count: 0 });

  if (!product) {
    return (
      <SafeAreaView style={s.centerContainer}>
        <Text style={s.errorText}>Không tìm thấy thông tin sản phẩm.</Text>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backBtnText}>Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const formatPrice = (price: number) => price.toLocaleString('vi-VN') + ' đ';

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1,
    });

    Alert.alert('Thành công', `Đã thêm "${product.name}" (Size: ${selectedSize}) vào giỏ hàng!`, [
      { text: 'Tiếp tục xem', style: 'cancel' },
      { text: 'Xem giỏ hàng', onPress: () => router.push('/cart') },
    ]);
  };

  const handleDeleteProduct = () => {
    Alert.alert('Xóa sản phẩm', `Bạn có chắc chắn muốn xóa "${product.name}" không?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          await deleteProduct(product.id);
          router.replace('/');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={s.container}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity style={s.iconBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A202C" />
        </TouchableOpacity>

        <Text style={s.headerTitle}>Chi tiết sản phẩm</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity style={s.iconBtn} onPress={handleDeleteProduct} disabled={isLoading}>
            <Ionicons name="trash-outline" size={23} color="#E53E3E" />
          </TouchableOpacity>
          <TouchableOpacity style={s.iconBtn} onPress={() => router.push('/cart')}>
            <Ionicons name="cart-outline" size={24} color="#1A202C" />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Image source={{ uri: product.image }} style={s.image} />

          <View style={s.infoContainer}>
            <Text style={s.name}>{product.name}</Text>

            <View style={s.priceRatingRow}>
              <Text style={s.price}>{formatPrice(product.price)}</Text>
              <View style={s.ratingSummaryBadge}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={s.ratingSummaryText}>
                  {ratingSummary.count > 0
                    ? `${ratingSummary.avg} (${ratingSummary.count} đánh giá)`
                    : 'Chưa có đánh giá'}
                </Text>
              </View>
            </View>

            <Text style={s.sectionTitle}>Chọn kích thước (Size):</Text>
            <View style={s.sizeRow}>
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <TouchableOpacity
                    key={size}
                    style={[s.sizeBox, isSelected && s.sizeBoxActive]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text style={[s.sizeText, isSelected && s.sizeTextActive]}>{size}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={s.sectionTitle}>Mô tả sản phẩm:</Text>
            <Text style={s.description}>{product.description}</Text>

            <View style={s.divider} />

            <ProductReviewsSection productId={product.id} onSummaryChange={setRatingSummary} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={s.footer}>
        <TouchableOpacity style={s.addToCartBtn} onPress={handleAddToCart}>
          <Ionicons name="bag-add-outline" size={20} color="#FFFFFF" />
          <Text style={s.addToCartText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
