import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category/entities/category.entity';
import { Order, OrderStatus, PaymentMethod } from './order/entities/order.entity';
import { Product } from './product/entities/product.entity';
import { Review } from './review/entities/review.entity';


@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Review) private reviewRepo: Repository<Review>,
  ) {}

  

  async onModuleInit() {
    // Chỉ nạp dữ liệu mẫu nếu bảng Category đang trống
    const count = await this.categoryRepo.count();
    if (count > 0) return;

    // 1. TẠO 5 DANH MỤC
    const categoriesData = [
      { name: 'Áo Thun', description: 'Áo thun cotton thoáng mát, năng động' },
      { name: 'Áo Khoác', description: 'Áo khoác thời trang, chống nắng giữ ấm' },
      { name: 'Quần Dài', description: 'Quần jeans, quần tây và kaki nam nữ' },
      { name: 'Áo Sơ Mi', description: 'Áo sơ mi công sở và dạo phố lịch lãm' },
      { name: 'Phụ Kiện', description: 'Nón, túi xách, thắt lưng thời trang' },
    ];

    const savedCategories = await this.categoryRepo.save(
      categoriesData.map((c) => this.categoryRepo.create(c)),
    );

    // 2. TẠO 5 SẢN PHẨM CHO MỖI DANH MỤC (TỔNG 25 SẢN PHẨM)
    const host = 'https://' + 'images.' + 'unsplash.com';
    const prefix = '/photo-';
    const base = host + prefix;

    const productTemplates: Record<
      string,
      { name: string; price: number; desc: string; image: string }[]
    > = {
      'Áo Thun': [
        {
          name: 'Áo Thun Basic Trắng',
          price: 199000,
          desc: '100% cotton co giãn 4 chiều, thấm hút tốt.',
          image: base + '1521572163474-6864f9cf17ab?w=600&q=80',
        },
        {
          name: 'Áo Thun Oversize Đen',
          price: 250000,
          desc: 'Form rộng streetwear, vải dày dặn không xù lông.',
          image: base + '1583743814966-8936f5b7be1a?w=600&q=80',
        },
        {
          name: 'Áo Thun Polo Nam Xanh Than',
          price: 320000,
          desc: 'Vải cá sấu thoáng khí, cổ bẻ lịch sự.',
          image: base + '1625910513413-5fc421e0fd5d?w=600&q=80',
        },
        {
          name: 'Áo Thun Kẻ Sọc Ngang',
          price: 220000,
          desc: 'Phong cách Hàn Quốc trẻ trung, dễ phối đồ.',
          image: base + '1523381210434-271e8be1f52b?w=600&q=80',
        },
        {
          name: 'Áo Thun Graphic In Hình',
          price: 275000,
          desc: 'Hình in sắc nét bền màu, chất vải mềm mịn.',
          image: base + '1503341504253-dff4815485f1?w=600&q=80',
        },
      ],
      'Áo Khoác': [
        {
          name: 'Áo Khoác Denim Xanh',
          price: 550000,
          desc: 'Áo khoác bò cổ điển, đường may chắc chắn.',
          image: base + '1551537482-f2075a1d41f2?w=600&q=80',
        },
        {
          name: 'Áo Khoác Bomber Kaki',
          price: 480000,
          desc: 'Chống gió nhẹ, có túi trong tiện lợi.',
          image: base + '1591047139829-d91aecb6caea?w=600&q=80',
        },
        {
          name: 'Áo Khoác Hoodie Nỉ Bông',
          price: 420000,
          desc: 'Giữ ấm tốt, nón 2 lớp dày dặn.',
          image: base + '1556821840-3a63f95609a7?w=600&q=80',
        },
        {
          name: 'Áo Khoác Dù Chống Nắng',
          price: 350000,
          desc: 'Siêu nhẹ, chống tia UV, trượt nước tốt.',
          image: base + '1544923246-77307dd654cb?w=600&q=80',
        },
        {
          name: 'Áo Khoác Cardigan Len Mỏng',
          price: 390000,
          desc: 'Phù hợp thời tiết se lạnh, khoác ngoài nhẹ nhàng.',
          image: base + '1434389677669-e08b4cac3105?w=600&q=80',
        },
      ],
      'Quần Dài': [
        {
          name: 'Quần Jeans Slimfit Xanh Đậm',
          price: 420000,
          desc: 'Ôm vừa vặn, chất vải mềm mại thoải mái.',
          image: base + '1542272604-787c3835535d?w=600&q=80',
        },
        {
          name: 'Quần Tây Công Sở Đen',
          price: 390000,
          desc: 'Form đứng lịch lãm, vải chống nhăn cao cấp.',
          image: base + '1624378439575-d8705ad7ae80?w=600&q=80',
        },
        {
          name: 'Quần Kaki Ống Suông Be',
          price: 360000,
          desc: 'Màu sắc nhã nhặn, dễ phối với sơ mi hoặc áo thun.',
          image: base + '1473966968600-fa801b869a1a?w=600&q=80',
        },
        {
          name: 'Quần Jogger Thun Thể Thao',
          price: 290000,
          desc: 'Bo gấu năng động, phù hợp tập gym và đi chơi.',
          image: base + '1552902865-b72c031ac5ea?w=600&q=80',
        },
        {
          name: 'Quần Baggy Jeans Rách Nhẹ',
          price: 450000,
          desc: 'Cá tính, che khuyết điểm chân cực tốt.',
          image: base + '1541099649105-f69ad21f3246?w=600&q=80',
        },
      ],
      'Áo Sơ Mi': [
        {
          name: 'Áo Sơ Mi Trắng Công Sở',
          price: 340000,
          desc: 'Vải bamboo chống nhăn, thoáng mát cả ngày.',
          image: base + '1596755094514-f87e34085b2c?w=600&q=80',
        },
        {
          name: 'Áo Sơ Mi Flannel Caro Đỏ',
          price: 380000,
          desc: 'Chất nỉ mềm, mặc đơn hoặc khoác ngoài đều đẹp.',
          image: base + '1589310243389-96a5483213a8?w=600&q=80',
        },
        {
          name: 'Áo Sơ Mi Linen Cổ Trụ',
          price: 365000,
          desc: 'Chất đũi tự nhiên mát mẻ, phong cách tối giản.',
          image: base + '1602810318383-e386cc2a3ccf?w=600&q=80',
        },
        {
          name: 'Áo Sơ Mi Tay Ngắn Họa Tiết',
          price: 295000,
          desc: 'Phù hợp đi biển, dạo phố mùa hè.',
          image: base + '1512436991641-6745cdb1723f?w=600&q=80',
        },
        {
          name: 'Áo Sơ Mi Oxford Xanh Nhạt',
          price: 350000,
          desc: 'Vải dệt Oxford bền bỉ, đứng form.',
          image: base + '1603252109303-2751441dd157?w=600&q=80',
        },
      ],
      'Phụ Kiện': [
        {
          name: 'Nón Lưỡi Trai Thêu Chữ',
          price: 150000,
          desc: 'Vải kaki dày, khóa điều chỉnh kích thước phía sau.',
          image: base + '1588850561407-ed78c282e89b?w=600&q=80',
        },
        {
          name: 'Túi Tote Vải Canvas Đen',
          price: 120000,
          desc: 'Đựng vừa laptop 15 inch, có khóa kéo miệng túi.',
          image: base + '1597484661643-2f5fef640dd1?w=600&q=80',
        },
        {
          name: 'Thắt Lưng Da Bò Khóa Kim',
          price: 280000,
          desc: 'Da thật bền bỉ, thiết kế tối giản sang trọng.',
          image: base + '1624222247344-550fb60583dc?w=600&q=80',
        },
        {
          name: 'Túi Đeo Chéo Mini Chống Nước',
          price: 210000,
          desc: 'Nhỏ gọn đựng điện thoại, ví tiền tiện lợi.',
          image: base + '1548036328-c9fa89d128fa?w=600&q=80',
        },
        {
          name: 'Set 3 Đôi Vớ Cổ Cao Cotton',
          price: 99000,
          desc: 'Thấm hút mồ hôi, khử mùi, co giãn tốt.',
          image: base + '1586350977771-b3b0abd50c82?w=600&q=80',
        },
      ],
    };

    const allProductsToCreate: Product[] = [];

    for (const cat of savedCategories) {
      const items = productTemplates[cat.name] || [];
      for (const item of items) {
        allProductsToCreate.push(
          this.productRepo.create({
            name: item.name,
            price: item.price,
            description: item.desc,
            image: item.image,
            categoryId: cat.id,
            sizes: ['S', 'M', 'L'],
          }),
        );
      }
    }

    const savedProducts = await this.productRepo.save(allProductsToCreate);

    // 3. TẠO 3 ĐÁNH GIÁ (REVIEW) CHO MỖI SẢN PHẨM (TỔNG 75 ĐÁNH GIÁ)
    const sampleReviewers = ['Minh Tuấn', 'Lan Anh', 'Hoàng Nam', 'Thu Thảo', 'Đức Huy', 'Ngọc Mai'];
    const sampleComments = [
      { rating: 5, text: 'Vải mặc rất mát và đúng form, giao hàng nhanh.' },
      { rating: 4, text: 'Đường may chắc chắn, đóng gói cẩn thận, sẽ ủng hộ tiếp.' },
      { rating: 5, text: 'Màu bên ngoài y hệt hình, chất lượng vượt tầm giá!' },
      { rating: 4, text: 'Sản phẩm ổn áp, mặc thoải mái, tư vấn nhiệt tình.' },
    ];

    const allReviewsToCreate: Review[] = [];
    savedProducts.forEach((prod, pIdx) => {
      for (let i = 0; i < 3; i++) {
        const reviewer = sampleReviewers[(pIdx + i) % sampleReviewers.length];
        const template = sampleComments[(pIdx + i) % sampleComments.length];
        allReviewsToCreate.push(
          this.reviewRepo.create({
            productId: prod.id,
            reviewerName: reviewer,
            rating: template.rating,
            comment: template.text,
          }),
        );
      }
    });

    await this.reviewRepo.save(allReviewsToCreate);

    // 4. TẠO 5 ĐƠN HÀNG MẪU Ở CÁC TRẠNG THÁI KHÁC NHAU
    const today = new Date().toLocaleDateString('vi-VN');
    const ordersToCreate = [
      {
        customerName: 'Nguyễn Văn A',
        phone: '0901234567',
        address: '123 Lê Lợi, Quận 1, TP.HCM',
        paymentMethod: PaymentMethod.COD,
        status: OrderStatus.PENDING,
        totalAmount: savedProducts[0].price + savedProducts[5].price * 2,
        orderDate: today,
        items: [
          { productId: savedProducts[0].id, size: 'M', quantity: 1, price: savedProducts[0].price },
          { productId: savedProducts[5].id, size: 'L', quantity: 2, price: savedProducts[5].price },
        ],
      },
      {
        customerName: 'Trần Thị B',
        phone: '0912345678',
        address: '45 Nguyễn Huệ, Quận 1, TP.HCM',
        paymentMethod: PaymentMethod.VIETQR,
        status: OrderStatus.SHIPPING,
        totalAmount: savedProducts[10].price,
        orderDate: today,
        items: [
          { productId: savedProducts[10].id, size: 'L', quantity: 1, price: savedProducts[10].price },
        ],
      },
      {
        customerName: 'Lê Hoàng C',
        phone: '0987654321',
        address: '78 Điện Biên Phủ, Bình Thạnh, TP.HCM',
        paymentMethod: PaymentMethod.COD,
        status: OrderStatus.COMPLETED,
        totalAmount: savedProducts[15].price * 2,
        orderDate: '15/12/2026',
        items: [
          { productId: savedProducts[15].id, size: 'M', quantity: 2, price: savedProducts[15].price },
        ],
      },
      {
        customerName: 'Phạm Minh D',
        phone: '0933445566',
        address: '12 Võ Văn Tần, Quận 3, TP.HCM',
        paymentMethod: PaymentMethod.VIETQR,
        status: OrderStatus.COMPLETED,
        totalAmount: savedProducts[20].price + savedProducts[1].price,
        orderDate: '12/12/2026',
        items: [
          { productId: savedProducts[20].id, size: 'M', quantity: 1, price: savedProducts[20].price },
          { productId: savedProducts[1].id, size: 'S', quantity: 1, price: savedProducts[1].price },
        ],
      },
      {
        customerName: 'Võ Thị E',
        phone: '0977889900',
        address: '99 Cách Mạng Tháng 8, Quận 10, TP.HCM',
        paymentMethod: PaymentMethod.COD,
        status: OrderStatus.CANCELLED,
        totalAmount: savedProducts[6].price,
        orderDate: '10/12/2026',
        items: [
          { productId: savedProducts[6].id, size: 'L', quantity: 1, price: savedProducts[6].price },
        ],
      },
    ];

    await this.orderRepo.save(ordersToCreate.map((o) => this.orderRepo.create(o)));

    console.log('✅ Đã seed thành công: 5 Danh mục, 25 Sản phẩm, 75 Đánh giá và 5 Đơn hàng!');
  }
}
