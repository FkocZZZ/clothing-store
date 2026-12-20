import { Product } from '@/shared/mockData';
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { HomeStyles as s } from './Home.styles';

export function ProductCard({ item }: { item: Product }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={s.card}
      onPress={() => router.push({ pathname: '/detail', params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={s.productImage} />
      <View style={s.cardBody}>
        <Text style={s.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={s.productPrice}>{item.price.toLocaleString('vi-VN')}đ</Text>
      </View>
    </TouchableOpacity>
  );
}
