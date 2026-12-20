import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AddProductModal } from './AddProductModal';
import { CategoryDrawer } from './CategoryDrawer';
import { HomeStyles as s } from './Home.styles';
import { ProductCard } from './ProductCart';

const normalizeText = (str: string) =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();

export default function HomeScreen() {
  const router = useRouter();
  
  // Lấy dữ liệu & action từ Zustand Store
 const { categories, products, cart, isLoading, fetchInitialData, addProduct } = useAppStore();

  useEffect(() => {
    fetchInitialData();
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const featuredCategories = useMemo(() => {
    const top = [{ id: 'ALL', name: 'Tất cả', description: '' }, ...categories.slice(0, 4)];
    if (!top.some((cat) => cat.id === selectedCategory)) {
      const selectedObj = categories.find((cat) => cat.id === selectedCategory);
      if (selectedObj) return [top[0], selectedObj, ...top.slice(1)];
    }
    return top;
  }, [categories, selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = normalizeText(searchQuery);
    return products.filter((item) => {
      const matchCat = selectedCategory === 'ALL' || item.categoryId === selectedCategory;
      const matchSearch = normalizeText(item.name).includes(query);
      return matchCat && matchSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <Drawer
      open={isDrawerOpen}
      onOpen={() => setIsDrawerOpen(true)}
      onClose={() => setIsDrawerOpen(false)}
      drawerStyle={{ width: '78%' }}
      swipeEdgeWidth={40}
      renderDrawerContent={() => (
        <CategoryDrawer
          selectedCategory={selectedCategory}
          onClose={() => setIsDrawerOpen(false)}
          onSelectCategory={(id) => {
            setSelectedCategory(id);
            setIsDrawerOpen(false);
          }}
        />
      )}
    >
      <SafeAreaView style={s.container}>
        {/* HEADER */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <TouchableOpacity style={s.menuButton} onPress={() => setIsDrawerOpen(true)}>
              <Ionicons name="menu-outline" size={26} color="#1A202C" />
            </TouchableOpacity>
            <Text style={s.headerTitle}>Cửa Hàng Thời Trang</Text>
          </View>

          <View style={s.headerActions}>
            <TouchableOpacity style={s.iconButton} onPress={() => setIsAddModalOpen(true)}>
              <Ionicons name="add-circle-outline" size={25} color="#2563EB" />
            </TouchableOpacity>
            <TouchableOpacity style={s.iconButton} onPress={() => router.push('/order-history')}>
              <Ionicons name="receipt-outline" size={24} color="#1A202C" />
            </TouchableOpacity>
            <TouchableOpacity style={s.iconButton} onPress={() => router.push('/cart')}>
              <Ionicons name="cart-outline" size={24} color="#1A202C" />
              {/* Hiển thị số món trong giỏ nếu > 0 */}
              {cart.length > 0 && (
                <View style={{ position: 'absolute', top: 0, right: 0, backgroundColor: '#E53E3E', borderRadius: 8, paddingHorizontal: 4 }}>
                  <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>{cart.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH BAR */}
        <View style={s.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#718096" />
          <TextInput
            style={s.searchInput}
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#A0AEC0" />
            </TouchableOpacity>
          )}
        </View>

        {/* CATEGORY FILTER */}
        <View style={s.categoryWrapper}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            data={featuredCategories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const isSelected = selectedCategory === item.id;
              return (
                <TouchableOpacity
                  style={[s.categoryChip, isSelected && s.categoryChipActive]}
                  onPress={() => setSelectedCategory(item.id)}
                >
                  <Text style={[s.categoryText, isSelected && s.categoryTextActive]}>{item.name}</Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* Vòng xoay Loading sẵn sàng cho API Render sau này */}
        {isLoading ? (
          <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ProductCard item={item} />}
            numColumns={2}
            columnWrapperStyle={s.row}
            contentContainerStyle={s.listContent}
            ListEmptyComponent={<Text style={s.emptyText}>Không tìm thấy sản phẩm phù hợp.</Text>}
          />
        )}

        {/* MODAL THÊM SẢN PHẨM */}
        <AddProductModal
          visible={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAddProduct={addProduct}
        />
      </SafeAreaView>
    </Drawer>
  );
}
