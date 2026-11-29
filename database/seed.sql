USE [FashionStoreDB]
GO
SET IDENTITY_INSERT [dbo].[Categories] ON 

INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (1, N'Áo nam', N'Thời trang nam')
INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (2, N'Quần nam', N'Các loại quần nam')
INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (3, N'Áo nữ', N'Thời trang nữ')
INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (4, N'Quần nữ', N'Các loại quần nữ')
INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (5, N'Áo khoác', N'Áo khoác nam và nữ')
INSERT [dbo].[Categories] ([CategoryID], [CategoryName], [Description]) VALUES (6, N'Phụ kiện', N'Phụ kiện thời trang')
SET IDENTITY_INSERT [dbo].[Categories] OFF
GO
SET IDENTITY_INSERT [dbo].[Products] ON 

INSERT [dbo].[Products] ([ProductID], [CategoryID], [ProductName], [Description], [Price], [ImageURL], [IsActive], [CreatedAt]) VALUES (1, 1, N'Áo thun Basic', N'Áo thun cotton', CAST(199000.00 AS Decimal(18, 2)), NULL, 1, CAST(N'2026-11-28T14:33:42.423' AS DateTime))
INSERT [dbo].[Products] ([ProductID], [CategoryID], [ProductName], [Description], [Price], [ImageURL], [IsActive], [CreatedAt]) VALUES (2, 1, N'Áo sơ mi', N'Áo sơ mi nam', CAST(299000.00 AS Decimal(18, 2)), NULL, 1, CAST(N'2026-11-28T14:33:42.423' AS DateTime))
INSERT [dbo].[Products] ([ProductID], [CategoryID], [ProductName], [Description], [Price], [ImageURL], [IsActive], [CreatedAt]) VALUES (3, 2, N'Quần Jeans', N'Quần jeans nam', CAST(399000.00 AS Decimal(18, 2)), NULL, 1, CAST(N'2026-11-28T14:33:42.423' AS DateTime))
INSERT [dbo].[Products] ([ProductID], [CategoryID], [ProductName], [Description], [Price], [ImageURL], [IsActive], [CreatedAt]) VALUES (4, 3, N'Áo Croptop', N'Áo thời trang nữ', CAST(179000.00 AS Decimal(18, 2)), NULL, 1, CAST(N'2026-11-28T14:33:42.423' AS DateTime))
INSERT [dbo].[Products] ([ProductID], [CategoryID], [ProductName], [Description], [Price], [ImageURL], [IsActive], [CreatedAt]) VALUES (5, 5, N'Áo Hoodie', N'Áo khoác nỉ', CAST(349000.00 AS Decimal(18, 2)), NULL, 1, CAST(N'2026-11-28T14:33:42.423' AS DateTime))
SET IDENTITY_INSERT [dbo].[Products] OFF
GO
SET IDENTITY_INSERT [dbo].[ProductVariants] ON 

INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (1, 1, N'M', N'Đen', 20)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (2, 1, N'L', N'Đen', 15)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (3, 1, N'M', N'Trắng', 30)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (4, 1, N'L', N'Trắng', 10)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (5, 2, N'M', N'Trắng', 15)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (6, 2, N'L', N'Trắng', 20)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (7, 3, N'M', N'Xanh', 10)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (8, 3, N'L', N'Xanh', 15)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (9, 4, N'S', N'Hồng', 20)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (10, 4, N'M', N'Hồng', 25)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (11, 5, N'M', N'Đen', 30)
INSERT [dbo].[ProductVariants] ([VariantID], [ProductID], [Size], [Color], [StockQuantity]) VALUES (12, 5, N'L', N'Đen', 20)
SET IDENTITY_INSERT [dbo].[ProductVariants] OFF
GO
