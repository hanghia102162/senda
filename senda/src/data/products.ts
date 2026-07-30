export interface Product {
  id: number
  categoryId: number
  name: string
  slug: string
  scientificName: string
  price: number
  oldPrice: number | null
  stock: number
  lightRequirement: string
  image: string
  galleryImages: string[]
  description: string
  careNote: string
  isBestSeller: boolean
  isFeatured: boolean
  isNew: boolean
  essentials: { icon: string; label: string }[]
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    categoryId: 1,
    name: 'Sen Đá Hồng Ngọc (Echeveria Pink)',
    slug: 'echeveria-pink',
    scientificName: 'Echeveria laui',
    price: 85000,
    oldPrice: 105000,
    stock: 24,
    lightRequirement: 'Bán râm',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800'
    ],
    description: 'Dòng sen đá Echeveria cao cấp có các cánh lá xếp thành hoa hồng chuẩn phom, bề mặt phủ lớp phấn trắng mỏng kiêu sa. Cây chuyển sang màu hồng đào rạng rỡ khi phơi đủ nắng ban sáng.',
    careNote: 'Hạn chế tưới nước trực tiếp lên đọt cây để giữ nguyên lớp phấn bảo vệ tự nhiên.',
    isBestSeller: true,
    isFeatured: true,
    isNew: true,
    essentials: [
      { icon: '☀️', label: 'Ánh Nắng Bán Râm' },
      { icon: '💧', label: 'Tưới 1 Lần / Tuần' },
      { icon: '🐾', label: 'An Toàn Thú Cụ' }
    ]
  },
  {
    id: 2,
    categoryId: 2,
    name: 'Móng Rồng Vằn Thâm (Haworthia)',
    slug: 'mong-rong-van',
    scientificName: 'Haworthia attenuata',
    price: 65000,
    oldPrice: 85000,
    stock: 12,
    lightRequirement: 'Nắng gắt',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800'
    ],
    description: 'Thuộc giống Haworthia khỏe mạnh bậc nhất, lá cây hình dải dẹp vươn cao với các vệt sọc trắng cộm trên nền lá xanh thẫm. Cực kỳ bền bỉ và phù hợp cho bàn làm việc.',
    careNote: 'Rất chịu hạn, chỉ cần tưới nước khi đất khô cứng hẳn.',
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    essentials: [
      { icon: '☀️', label: 'Nắng Mát / Văn Phòng' },
      { icon: '💧', label: 'Tưới 2 Lần / Tháng' },
      { icon: '🌿', label: 'Dễ Chăm 100%' }
    ]
  },
  {
    id: 3,
    categoryId: 2,
    name: 'Thạch Lan Mix Nhiều Màu (Lithops)',
    slug: 'thach-lan-mix',
    scientificName: 'Lithops spp.',
    price: 120000,
    oldPrice: 145000,
    stock: 5,
    lightRequirement: 'Trong nhà',
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800',
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800'
    ],
    description: 'Thạch lan hay còn gọi là "Viên đá sống", có hình dáng ngộ nghĩnh giống như các viên sỏi nhiều màu sắc. Khi đến mùa sinh sản, hoa thạch lan màu vàng hoặc trắng sẽ nhú lên ở khe lá vô cùng độc đáo.',
    careNote: 'Tuyệt đối ngưng tưới nước trong thời kỳ cây lột lá nhân giống.',
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    essentials: [
      { icon: '☀️', label: 'Nắng Tán Xạ' },
      { icon: '💧', label: 'Rất Ít Nước' },
      { icon: '💎', label: 'Giống Hiếm Độc Lạ' }
    ]
  },
  {
    id: 4,
    categoryId: 1,
    name: 'Sen Mắt Nai Viền Đỏ (Crassula)',
    slug: 'sen-mat-nai',
    scientificName: 'Crassula ovata',
    price: 95000,
    oldPrice: 120000,
    stock: 18,
    lightRequirement: 'Bán râm',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800'
    ],
    description: 'Dòng sen đá ngọc bích phong thủy mang lại may mắn và tài lộc. Cánh lá mọng tròn, bóng bẩy với đường viền màu đỏ tía sang trọng dưới ánh nắng.',
    careNote: 'Đặt ở vị trí có nắng sáng để giữ viền đỏ đậm nét.',
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    essentials: [
      { icon: '☀️', label: 'Nắng Ban Sáng' },
      { icon: '💧', label: 'Tưới Khi Đất Khô' },
      { icon: '✨', label: 'Ý Nghĩa Phong Thủy' }
    ]
  },
  {
    id: 5,
    categoryId: 1,
    name: 'Sen Đá Đỏ Chuỗi Ngọc (Sedum)',
    slug: 'sen-da-do',
    scientificName: 'Sedum rubrotinctum',
    price: 55000,
    oldPrice: null,
    stock: 30,
    lightRequirement: 'Nắng gắt',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800'
    ],
    description: 'Sedum chuỗi ngọc có lá hình hạt đậu béo mọng, xếp san sát nhau. Khi tiếp xúc nắng gắt, đầu lá ngả sang đỏ rực quyến rũ như những hạt ngọc ruby.',
    careNote: 'Rất thích phơi nắng full ngày, lớn nhanh và đẻ nhánh khỏe.',
    isBestSeller: true,
    isFeatured: false,
    isNew: false,
    essentials: [
      { icon: '☀️', label: 'Nắng Toàn Phần' },
      { icon: '💧', label: 'Dễ Chăm Đẻ Nhánh' },
      { icon: '🔴', label: 'Đổi Màu Theo Nắng' }
    ]
  },
  {
    id: 6,
    categoryId: 3,
    name: 'Xương Rồng Kim Cầu Tròn Mini',
    slug: 'xuong-rong-tron',
    scientificName: 'Echinocactus grusonii',
    price: 150000,
    oldPrice: 180000,
    stock: 8,
    lightRequirement: 'Trong nhà',
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=800'
    ],
    description: 'Xương rồng kim cầu tròn có phom dáng hình cầu hoàn hảo phủ dải gai vàng óng ánh. Phù hợp bày trí bàn học, kệ sách hoặc cửa sổ phong thủy.',
    careNote: 'Không nên tưới quá nhiều, chỉ tưới 1 lần/tháng.',
    isBestSeller: false,
    isFeatured: true,
    isNew: false,
    essentials: [
      { icon: '☀️', label: 'Nắng Thoáng Vừa' },
      { icon: '💧', label: 'Siêu Chịu Hạn' },
      { icon: '🌵', label: 'Xương Rồng Phong Thủy' }
    ]
  }
]
