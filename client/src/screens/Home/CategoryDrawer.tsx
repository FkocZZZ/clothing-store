import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeStyles as s } from './Home.styles';

interface Props {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onClose: () => void;
}

export function CategoryDrawer({ selectedCategory, onSelectCategory, onClose }: Props) {
  const { categories, products } = useAppStore();
  const allCategories = [
    { id: 'ALL', name: 'Tất cả sản phẩm', description: '' },
    ...categories,
  ];

  return (
    <SafeAreaView style={s.drawerContainer}>
      <View style={s.drawerHeader}>
        <Text style={s.drawerTitle}>Danh mục sản phẩm</Text>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={24} color="#4A5568" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.drawerList}>
        {allCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count =
            cat.id === 'ALL'
              ? products.length
              : products.filter((p) => p.categoryId === cat.id).length;

          return (
            <TouchableOpacity
              key={cat.id}
              style={[s.drawerItem, isSelected && s.drawerItemActive]}
              onPress={() => onSelectCategory(cat.id)}
            >
              <View style={s.drawerItemLeft}>
                <Ionicons
                  name={cat.id === 'ALL' ? 'grid-outline' : 'pricetag-outline'}
                  size={20}
                  color={isSelected ? '#2563EB' : '#4A5568'}
                />
                <Text style={[s.drawerItemText, isSelected && s.drawerItemTextActive]}>
                  {cat.name}
                </Text>
              </View>
              <View style={[s.countBadge, isSelected && s.countBadgeActive]}>
                <Text style={[s.countText, isSelected && s.countTextActive]}>{count}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
