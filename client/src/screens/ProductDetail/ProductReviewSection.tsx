import { useAppStore } from '@/shared/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, PanResponder, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ProductDetailStyles as s } from './ProductDetail.styles';

type Props = {
  productId: string;
  onSummaryChange: (summary: { avg: string; count: number }) => void;
};

export function ProductReviewsSection({ productId, onSummaryChange }: Props) {
  const { reviews: allReviews, addReview, isLoading } = useAppStore();

  const reviews = useMemo(
    () => allReviews.filter((r) => r.productId === productId),
    [allReviews, productId]
  );

  const [reviewerName, setReviewerName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');

  const starWidthRef = useRef(0);

  const calculateStars = (locationX: number) => {
    if (starWidthRef.current <= 0) return;
    const star = Math.ceil((locationX / starWidthRef.current) * 5);
    setRating(Math.max(1, Math.min(5, star)));
  };

  const starPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (evt) => calculateStars(evt.nativeEvent.locationX),
      onPanResponderMove: (evt) => calculateStars(evt.nativeEvent.locationX),
    })
  ).current;

  useEffect(() => {
    const avg =
      reviews.length === 0
        ? '0'
        : (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
    onSummaryChange({ avg, count: reviews.length });
  }, [reviews]);

  const handleSubmitReview = async () => {
    if (!reviewerName.trim() || !comment.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên và nội dung đánh giá.');
      return;
    }

    try {
      await addReview({
        productId,
        reviewerName: reviewerName.trim(),
        rating,
        comment: comment.trim(),
      });

      setReviewerName('');
      setComment('');
      setRating(5);
      Alert.alert('Cảm ơn bạn!', 'Đánh giá của bạn đã được đăng.');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể gửi đánh giá lúc này. Vui lòng thử lại.');
    }
  };

  const renderStars = (score: number, size = 16, interactive = false) => (
    <View
      onLayout={
        interactive
          ? (e) => {
              starWidthRef.current = e.nativeEvent.layout.width;
            }
          : undefined
      }
      style={s.starsRow}
      {...(interactive ? starPanResponder.panHandlers : {})}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <View key={star} pointerEvents="none">
          <Ionicons name={star <= score ? 'star' : 'star-outline'} size={size} color="#F59E0B" />
        </View>
      ))}
    </View>
  );

  return (
    <View>
      <Text style={s.reviewHeaderTitle}>Đánh giá sản phẩm ({reviews.length})</Text>

      <View style={s.reviewForm}>
        <Text style={s.formLabel}>Gửi đánh giá của bạn:</Text>
        <View style={s.ratingPickerRow}>
          <Text style={s.ratingPickerText}>Chọn số sao:</Text>
          {renderStars(rating, 24, true)}
        </View>

        <TextInput
          style={s.reviewInput}
          placeholder="Tên của bạn..."
          value={reviewerName}
          onChangeText={setReviewerName}
        />

        <TextInput
          style={[s.reviewInput, s.reviewTextArea]}
          placeholder="Chia sẻ cảm nhận về chất liệu, form dáng..."
          multiline
          numberOfLines={3}
          value={comment}
          onChangeText={setComment}
        />

        <TouchableOpacity
          style={s.submitReviewBtn}
          onPress={handleSubmitReview}
          disabled={isLoading}
        >
          <Text style={s.submitReviewText}>
            {isLoading ? 'Đang gửi...' : 'Gửi đánh giá'}
          </Text>
        </TouchableOpacity>
      </View>

      {reviews.length === 0 ? (
        <Text style={s.emptyReviewText}>
          Chưa có đánh giá nào. Hãy là người đầu tiên nhận xét sản phẩm này!
        </Text>
      ) : (
        <View style={s.reviewList}>
          {reviews.map((rev) => (
            <View key={rev.id} style={s.reviewCard}>
              <View style={s.reviewCardHeader}>
                <Text style={s.reviewerName}>{rev.reviewerName}</Text>
                <Text style={s.reviewDate}>
                  {rev.createdAt ? String(rev.createdAt).split('T')[0] : ''}
                </Text>
              </View>
              {renderStars(rev.rating, 14)}
              <Text style={s.reviewComment}>{rev.comment}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
