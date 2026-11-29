USE FashionStoreDB;
GO

-- 1. Kiểm tra cơ sở dữ liệu hiện tại
SELECT DB_NAME() AS DatabaseName;
GO

-- 2. Kiểm tra danh sách bảng
SELECT TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_TYPE = 'BASE TABLE'
    AND TABLE_SCHEMA = 'dbo'
ORDER BY TABLE_NAME;
GO

-- 3. Kiểm tra số lượng bảng nghiệp vụ
SELECT COUNT(*) AS TotalTables
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_TYPE = 'BASE TABLE'
    AND TABLE_SCHEMA = 'dbo'
    AND TABLE_NAME IN (
        'Users',
        'Categories',
        'Products',
        'ProductVariants',
        'CartItems',
        'Orders',
        'OrderItems'
    );
GO

-- 4. Kiểm tra số lượng dữ liệu trong từng bảng
SELECT 'Users' AS TableName, COUNT(*) AS Total FROM Users
UNION ALL
SELECT 'Categories', COUNT(*) FROM Categories
UNION ALL
SELECT 'Products', COUNT(*) FROM Products
UNION ALL
SELECT 'ProductVariants', COUNT(*) FROM ProductVariants
UNION ALL
SELECT 'CartItems', COUNT(*) FROM CartItems
UNION ALL
SELECT 'Orders', COUNT(*) FROM Orders
UNION ALL
SELECT 'OrderItems', COUNT(*) FROM OrderItems;
GO

-- 5. Kiểm tra danh mục sản phẩm
SELECT * FROM Categories;
GO

-- 6. Kiểm tra sản phẩm và danh mục tương ứng
SELECT
    p.ProductID,
    p.ProductName,
    c.CategoryName,
    p.Price,
    p.IsActive
FROM Products p
JOIN Categories c
    ON p.CategoryID = c.CategoryID;
GO

-- 7. Kiểm tra biến thể sản phẩm
SELECT
    p.ProductName,
    v.VariantID,
    v.Size,
    v.Color,
    v.StockQuantity
FROM ProductVariants v
JOIN Products p
    ON v.ProductID = p.ProductID;
GO

-- 8. Kiểm tra tổng tồn kho của từng sản phẩm
SELECT
    p.ProductID,
    p.ProductName,
    COUNT(v.VariantID) AS TotalVariants,
    COALESCE(SUM(v.StockQuantity), 0) AS TotalStock
FROM Products p
LEFT JOIN ProductVariants v
    ON p.ProductID = v.ProductID
GROUP BY p.ProductID, p.ProductName;
GO

-- 9. Kiểm tra tổng số lượng hàng tồn kho
SELECT SUM(StockQuantity) AS TotalStock
FROM ProductVariants;
GO

-- 10. Kiểm tra danh sách khóa ngoại
SELECT
    name AS ForeignKeyName,
    OBJECT_NAME(parent_object_id) AS SourceTable,
    OBJECT_NAME(referenced_object_id) AS ReferencedTable,
    is_disabled AS IsDisabled,
    is_not_trusted AS IsNotTrusted
FROM sys.foreign_keys;
GO

-- 11. Kiểm tra vi phạm các ràng buộc dữ liệu
DBCC CHECKCONSTRAINTS WITH ALL_CONSTRAINTS;
GO