/* ==========================================================================
   DỮ LIỆU MẪU PHỤC VỤ DEMO KHI API BACKEND CHƯA TRIỂN KHAI ĐẦY ĐỦ
   Cấu trúc trường bám sát các bảng: Categories, Products, ProductVariants
   ========================================================================== */

const MOCK_CATEGORIES = [
    {
        CategoryID: 1,
        CategoryName: 'Áo nam',
        Description: 'Áo thun, áo sơ mi và áo tay dài phong cách tối giản dành cho nam.'
    },
    {
        CategoryID: 2,
        CategoryName: 'Quần nam',
        Description: 'Quần tây, quần chino và quần ống đứng dành cho nam.'
    },
    {
        CategoryID: 3,
        CategoryName: 'Áo nữ',
        Description: 'Áo thun, áo sơ mi và áo kiểu cơ bản dành cho nữ.'
    },
    {
        CategoryID: 4,
        CategoryName: 'Quần nữ',
        Description: 'Quần dài, quần âu và quần ống suông dành cho nữ.'
    },
    {
        CategoryID: 5,
        CategoryName: 'Áo khoác',
        Description: 'Áo khoác kaki, áo khoác denim, áo hoodie và áo nỉ.'
    },
    {
        CategoryID: 6,
        CategoryName: 'Phụ kiện',
        Description: 'Túi tote canvas, mũ lưỡi trai và mũ len cơ bản.'
    }
];

const MOCK_PRODUCTS = [
    {
        ProductID: 1,
        CategoryID: 1,
        ProductName: 'Áo Thun Cotton Basic Trắng',
        Description: 'Áo thun cổ tròn chất liệu 100% cotton thoáng mát, phom suông dễ phối đồ hằng ngày.',
        Price: 249000,
        ImageURL: '../assets/images/products/ao-thun-basic-trang.jpg',
        IsActive: true
    },
    {
        ProductID: 2,
        CategoryID: 1,
        ProductName: 'Áo Thun Dài Tay Henley Đen',
        Description: 'Áo thun dài tay cổ trụ 3 khuy cài, chất vải cotton dệt mềm mại, giữ phom ổn định.',
        Price: 329000,
        ImageURL: '../assets/images/products/ao-henley-dai-tay-den.jpg',
        IsActive: true
    },
    {
        ProductID: 3,
        CategoryID: 1,
        ProductName: 'Áo Sơ Mi Flannel Caro Đen Trắng',
        Description: 'Áo sơ mi dài tay họa tiết caro cổ điển, chất liệu flannel dày dặn phù hợp mặc ngoài hoặc cài khuy.',
        Price: 449000,
        ImageURL: '../assets/images/products/ao-so-mi-flannel-caro.jpg',
        IsActive: true
    },
    {
        ProductID: 4,
        CategoryID: 1,
        ProductName: 'Áo Sơ Mi Poplin Ngắn Tay Kẻ Xanh',
        Description: 'Áo sơ mi ngắn tay chất poplin nhẹ, ít nhăn, đường may gọn gàng cho môi trường công sở và dạo phố.',
        Price: 389000,
        ImageURL: '../assets/images/products/ao-so-mi-ngan-tay-ke.jpg',
        IsActive: true
    },
    {
        ProductID: 5,
        CategoryID: 2,
        ProductName: 'Quần Chino Nam Ống Đứng Đen',
        Description: 'Quần chino vải cotton co giãn nhẹ, dáng ống đứng lịch sự, hai túi chéo phía trước.',
        Price: 549000,
        ImageURL: '../assets/images/products/quan-chino-den.jpg',
        IsActive: true
    },
    {
        ProductID: 6,
        CategoryID: 3,
        ProductName: 'Áo Sơ Mi Oxford Ngắn Tay Xanh Nhạt',
        Description: 'Áo sơ mi vải Oxford thoáng khí, cổ bẻ truyền thống, dễ kết hợp với quần âu hoặc chân váy.',
        Price: 399000,
        ImageURL: '../assets/images/products/ao-so-mi-oxford-xanh.jpg',
        IsActive: true
    },
    {
        ProductID: 7,
        CategoryID: 3,
        ProductName: 'Áo Ba Lỗ Thể Thao Nữ',
        Description: 'Áo ba lỗ dáng vừa vặn, chất vải co giãn thấm hút mồ hôi tốt cho vận động và mặc thường ngày.',
        Price: 219000,
        ImageURL: '../assets/images/products/ao-ba-lo-nu.jpg',
        IsActive: true
    },
    {
        ProductID: 8,
        CategoryID: 3,
        ProductName: 'Áo Sơ Mi Cổ Đức Kẻ Sọc',
        Description: 'Áo sơ mi 100% cotton sợi dệt sọc mảnh, cổ đứng giữ dáng chuẩn.',
        Price: 459000,
        ImageURL: '../assets/images/products/ao-so-mi-soc-hong.jpg',
        IsActive: true
    },
    {
        ProductID: 9,
        CategoryID: 4,
        ProductName: 'Quần Tây Nữ Ống Suông Cơ Bản',
        Description: 'Quần tây cạp cao dáng suông thanh lịch, chất vải đứng phom ít nhăn.',
        Price: 529000,
        ImageURL: '',
        IsActive: true
    },
    {
        ProductID: 10,
        CategoryID: 5,
        ProductName: 'Áo Hoodie Nỉ Khóa Kéo Đen',
        Description: 'Áo hoodie nỉ bông có khóa kéo kim loại và túi kangaroo phía trước, giữ ấm tốt.',
        Price: 599000,
        ImageURL: '../assets/images/products/ao-hoodie-zip-den.jpg',
        IsActive: true
    },
    {
        ProductID: 11,
        CategoryID: 5,
        ProductName: 'Áo Khoác Kaki Dáng Suông Be',
        Description: 'Áo khoác dáng suông màu be trung tính, lớp lót thoáng khí kèm túi trong tiện dụng.',
        Price: 790000,
        ImageURL: '../assets/images/products/ao-khoac-kaki-be.jpg',
        IsActive: true
    },
    {
        ProductID: 12,
        CategoryID: 5,
        ProductName: 'Áo Khoác Denim Phối Tay',
        Description: 'Áo khoác denim khóa kéo giữa phối tay chần bông mỏng, hai túi hộp phía trước.',
        Price: 749000,
        ImageURL: '../assets/images/products/ao-khoac-denim-phoi-tay.jpg',
        IsActive: true
    },
    {
        ProductID: 13,
        CategoryID: 5,
        ProductName: 'Áo Khoác Nỉ Họa Tiết Xanh',
        Description: 'Áo khoác chất liệu fleece mềm ấm, cổ đứng có khóa kéo toàn thân.',
        Price: 520000,
        ImageURL: '../assets/images/products/ao-khoac-ni-xanh.jpg',
        IsActive: false
    },
    {
        ProductID: 14,
        CategoryID: 6,
        ProductName: 'Túi Tote Vải Canvas Nắp Gập',
        Description: 'Túi tote chất liệu canvas dày dặn, quai đeo điều chỉnh linh hoạt, đựng vừa laptop 14 inch.',
        Price: 420000,
        ImageURL: '../assets/images/products/tui-tote-canvas-be.jpg',
        IsActive: true
    },
    {
        ProductID: 15,
        CategoryID: 6,
        ProductName: 'Mũ Len Beanie Đen Basic',
        Description: 'Mũ len dệt kim gân nổi co giãn êm ái, phù hợp thời tiết se lạnh.',
        Price: 179000,
        ImageURL: '../assets/images/products/mu-len-beanie-den.jpg',
        IsActive: true
    },
    {
        ProductID: 16,
        CategoryID: 6,
        ProductName: 'Mũ Lưỡi Trai Snapback Trắng',
        Description: 'Mũ lưỡi trai form cứng màu trắng trơn tối giản, chất liệu kaki cotton.',
        Price: 199000,
        ImageURL: '../assets/images/products/mu-luoi-trai-trang.jpg',
        IsActive: true
    }
];

const MOCK_VARIANTS = [
    { VariantID: 1, ProductID: 1, Size: 'S', Color: 'Trắng', StockQuantity: 15 },
    { VariantID: 2, ProductID: 1, Size: 'M', Color: 'Trắng', StockQuantity: 22 },
    { VariantID: 3, ProductID: 1, Size: 'L', Color: 'Trắng', StockQuantity: 0 },
    { VariantID: 4, ProductID: 1, Size: 'XL', Color: 'Trắng', StockQuantity: 8 },

    { VariantID: 5, ProductID: 2, Size: 'M', Color: 'Đen', StockQuantity: 12 },
    { VariantID: 6, ProductID: 2, Size: 'L', Color: 'Đen', StockQuantity: 9 },
    { VariantID: 7, ProductID: 2, Size: 'XL', Color: 'Xám đậm', StockQuantity: 5 },

    { VariantID: 8, ProductID: 3, Size: 'M', Color: 'Caro Đen Trắng', StockQuantity: 10 },
    { VariantID: 9, ProductID: 3, Size: 'L', Color: 'Caro Đen Trắng', StockQuantity: 6 },

    { VariantID: 10, ProductID: 4, Size: 'S', Color: 'Xanh nhạt', StockQuantity: 7 },
    { VariantID: 11, ProductID: 4, Size: 'M', Color: 'Xanh nhạt', StockQuantity: 14 },
    { VariantID: 12, ProductID: 4, Size: 'L', Color: 'Xanh nhạt', StockQuantity: 0 },

    { VariantID: 13, ProductID: 5, Size: 'M', Color: 'Đen', StockQuantity: 18 },
    { VariantID: 14, ProductID: 5, Size: 'L', Color: 'Đen', StockQuantity: 11 },
    { VariantID: 15, ProductID: 5, Size: 'XL', Color: 'Đen', StockQuantity: 4 },

    { VariantID: 16, ProductID: 6, Size: 'S', Color: 'Xanh da trời', StockQuantity: 9 },
    { VariantID: 17, ProductID: 6, Size: 'M', Color: 'Xanh da trời', StockQuantity: 13 },

    { VariantID: 18, ProductID: 7, Size: 'S', Color: 'Xám', StockQuantity: 12 },
    { VariantID: 19, ProductID: 7, Size: 'M', Color: 'Xanh denim', StockQuantity: 7 },

    { VariantID: 20, ProductID: 8, Size: 'S', Color: 'Hồng sọc', StockQuantity: 6 },
    { VariantID: 21, ProductID: 8, Size: 'M', Color: 'Hồng sọc', StockQuantity: 8 },

    { VariantID: 22, ProductID: 9, Size: 'S', Color: 'Đen', StockQuantity: 10 },
    { VariantID: 23, ProductID: 9, Size: 'M', Color: 'Be', StockQuantity: 5 },

    { VariantID: 24, ProductID: 10, Size: 'M', Color: 'Đen', StockQuantity: 14 },
    { VariantID: 25, ProductID: 10, Size: 'L', Color: 'Đen', StockQuantity: 9 },
    { VariantID: 26, ProductID: 10, Size: 'XL', Color: 'Đen', StockQuantity: 0 },

    { VariantID: 27, ProductID: 11, Size: 'M', Color: 'Be', StockQuantity: 7 },
    { VariantID: 28, ProductID: 11, Size: 'L', Color: 'Be', StockQuantity: 4 },

    { VariantID: 29, ProductID: 12, Size: 'M', Color: 'Xanh denim', StockQuantity: 5 },
    { VariantID: 30, ProductID: 12, Size: 'L', Color: 'Xanh denim', StockQuantity: 3 },

    { VariantID: 31, ProductID: 13, Size: 'M', Color: 'Xanh navy', StockQuantity: 6 },

    { VariantID: 32, ProductID: 14, Size: 'Free Size', Color: 'Be', StockQuantity: 20 },
    { VariantID: 33, ProductID: 15, Size: 'Free Size', Color: 'Đen', StockQuantity: 25 },
    { VariantID: 34, ProductID: 16, Size: 'Free Size', Color: 'Trắng', StockQuantity: 16 }
];
