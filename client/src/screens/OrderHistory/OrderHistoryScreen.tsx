import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderCard } from './OrderCard';
import { styles } from './OrderHistory.styles';

export default function OrderHistoryScreen() {
  const router = useRouter();
  const { orders, updateOrderStatus } = useAppStore();
  const [isShopMode, setIsShopMode] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.replace('/')}>
          <Ionicons name="home-outline" size={24} color="#1A202C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Lịch Sử Đơn Hàng</Text>

        <TouchableOpacity
          style={[styles.roleToggleBtn, isShopMode && styles.roleToggleBtnShop]}
          onPress={() => setIsShopMode((prev) => !prev)}
        >
          <Ionicons
            name={isShopMode ? 'storefront' : 'person'}
            size={14}
            color={isShopMode ? '#FFFFFF' : '#4A5568'}
          />
          <Text style={[styles.roleToggleText, isShopMode && styles.roleToggleTextShop]}>
            {isShopMode ? 'Shop' : 'Khách'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OrderCard
            item={item}
            isShopMode={isShopMode}
            onUpdateStatus={updateOrderStatus}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color="#CBD5E0" />
            <Text style={styles.emptyText}>Bạn chưa có đơn hàng nào</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.replace('/')}>
              <Text style={styles.shopBtnText}>Mua sắm ngay</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </SafeAreaView>
  );
}
