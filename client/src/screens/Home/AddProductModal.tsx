import { ProductSize } from '@/shared/mockData';
import { CreateProductPayload, useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { ms } from './Home.styles';

interface Props {
  visible: boolean;
  onClose: () => void;
  onAddProduct: (payload: CreateProductPayload) => Promise<void>;
}

const ALL_SIZES: ProductSize[] = ['S', 'M', 'L'];

export function AddProductModal({ visible, onClose, onAddProduct }: Props) {
  const { categories, isLoading } = useAppStore();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imgUrl, setImgUrl] = useState('https://loremflickr.com');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [sizes, setSizes] = useState<ProductSize[]>(['M', 'L']);

  // Tự động chọn danh mục đầu tiên khi dữ liệu API tải xong
  useEffect(() => {
    if (categories.length > 0 && !categoryId) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  const toggleSize = (size: ProductSize) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.3,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      const finalUri = asset.base64
        ? `data:image/jpeg;base64,${asset.base64}`
        : asset.uri;
      setImgUrl(finalUri);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !price.trim() || sizes.length === 0 || !categoryId) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập Tên, Giá, Danh mục và chọn ít nhất 1 Size.');
      return;
    }

    try {
      await onAddProduct({
        name: name.trim(),
        price: Number(price),
        image: imgUrl,
        description: description.trim() || 'Sản phẩm thời trang mới.',
        categoryId,
        sizes,
      });

      setName('');
      setPrice('');
      setDescription('');
      setImgUrl('https://loremflickr.com');
      onClose();
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể thêm sản phẩm lúc này. Vui lòng kiểm tra server.');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={ms.overlay}>
        <View style={ms.container}>
          <View style={ms.header}>
            <Text style={ms.title}>Thêm Sản Phẩm Mới</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#4A5568" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={ms.label}>Hình ảnh sản phẩm</Text>
            <TouchableOpacity style={ms.imagePickerBox} onPress={pickImage}>
              <Image source={{ uri: imgUrl }} style={ms.previewImage} />
              <View>
                <Text style={ms.pickBtnText}>Chọn ảnh từ thư viện</Text>
                <Text style={ms.pickSubText}>Bấm để tải ảnh từ điện thoại</Text>
              </View>
            </TouchableOpacity>

            <Text style={ms.label}>Tên sản phẩm *</Text>
            <TextInput
              style={ms.input}
              placeholder="Ví dụ: Áo Polo Nam"
              value={name}
              onChangeText={setName}
            />

            <Text style={ms.label}>Giá bán (VNĐ) *</Text>
            <TextInput
              style={ms.input}
              placeholder="Ví dụ: 299000"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
            />

            <Text style={ms.label}>Danh mục *</Text>
            <View style={ms.chipRow}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[ms.chip, categoryId === cat.id && ms.chipActive]}
                  onPress={() => setCategoryId(cat.id)}
                >
                  <Text style={[ms.chipText, categoryId === cat.id && ms.chipTextActive]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={ms.label}>Kích thước (Size) *</Text>
            <View style={ms.chipRow}>
              {ALL_SIZES.map((sz) => (
                <TouchableOpacity
                  key={sz}
                  style={[ms.chip, sizes.includes(sz) && ms.chipActive]}
                  onPress={() => toggleSize(sz)}
                >
                  <Text style={[ms.chipText, sizes.includes(sz) && ms.chipTextActive]}>{sz}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={ms.label}>Mô tả</Text>
            <TextInput
              style={[ms.input, { height: 70, textAlignVertical: 'top' }]}
              multiline
              placeholder="Mô tả chất liệu, kiểu dáng..."
              value={description}
              onChangeText={setDescription}
            />
          </ScrollView>

          <TouchableOpacity style={ms.saveBtn} onPress={handleSave} disabled={isLoading}>
            <Text style={ms.saveBtnText}>
              {isLoading ? 'Đang lưu...' : 'Lưu sản phẩm'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

