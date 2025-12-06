        const foodDatabase = [
            { id: 1, name: "Cơm trắng", category: "grains", calories: 130, protein: 2.7, carb: 28, fat: 0.3, fiber: 0.4, sugar: 0.1, icon: "fa-bowl-rice" },
            { id: 2, name: "Cơm gạo lứt", category: "grains", calories: 111, protein: 2.6, carb: 23, fat: 0.9, fiber: 1.8, sugar: 0.4, icon: "fa-bowl-rice" },
            { id: 3, name: "Bánh mì trắng", category: "grains", calories: 265, protein: 9, carb: 49, fat: 3.2, fiber: 2.7, sugar: 5, icon: "fa-bread-slice" },
            { id: 4, name: "Bánh mì đen", category: "grains", calories: 250, protein: 13, carb: 48, fat: 3.5, fiber: 6, sugar: 5, icon: "fa-bread-slice" },
            { id: 5, name: "Phở bò", category: "vietnamese", calories: 450, protein: 25, carb: 60, fat: 12, fiber: 3, sugar: 2, icon: "fa-utensils" },
            { id: 6, name: "Bún chả", category: "vietnamese", calories: 480, protein: 28, carb: 55, fat: 15, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 7, name: "Bánh cuốn", category: "vietnamese", calories: 350, protein: 15, carb: 45, fat: 8, fiber: 2, sugar: 1, icon: "fa-utensils" },
            { id: 8, name: "Bánh xèo", category: "vietnamese", calories: 520, protein: 18, carb: 65, fat: 20, fiber: 3, sugar: 2, icon: "fa-utensils" },
            { id: 9, name: "Thịt gà", category: "protein", calories: 165, protein: 31, carb: 0, fat: 3.6, fiber: 0, sugar: 0, icon: "fa-drumstick-bite" },
            { id: 10, name: "Thịt bò", category: "protein", calories: 250, protein: 26, carb: 0, fat: 15, fiber: 0, sugar: 0, icon: "fa-hamburger" },
            { id: 11, name: "Thịt lợn", category: "protein", calories: 242, protein: 25, carb: 0, fat: 14, fiber: 0, sugar: 0, icon: "fa-bacon" },
            { id: 12, name: "Cá hồi", category: "protein", calories: 208, protein: 20, carb: 0, fat: 13, fiber: 0, sugar: 0, icon: "fa-fish" },
            { id: 13, name: "Cá thu", category: "protein", calories: 205, protein: 19, carb: 0, fat: 14, fiber: 0, sugar: 0, icon: "fa-fish" },
            { id: 14, name: "Tôm", category: "protein", calories: 85, protein: 18, carb: 0.2, fat: 0.5, fiber: 0, sugar: 0, icon: "fa-shrimp" },
            { id: 15, name: "Mực", category: "protein", calories: 92, protein: 15, carb: 3, fat: 1.5, fiber: 0, sugar: 0, icon: "fa-fish" },
            { id: 16, name: "Trứng gà", category: "protein", calories: 155, protein: 13, carb: 1.1, fat: 11, fiber: 0, sugar: 1.1, icon: "fa-egg" },
            { id: 17, name: "Trứng vịt", category: "protein", calories: 185, protein: 13, carb: 1.5, fat: 14, fiber: 0, sugar: 1.2, icon: "fa-egg" },
            { id: 18, name: "Đậu phụ", category: "protein", calories: 76, protein: 8, carb: 2, fat: 4, fiber: 1, sugar: 0.5, icon: "fa-square" },
            { id: 19, name: "Đậu nành", category: "protein", calories: 173, protein: 17, carb: 9.9, fat: 9, fiber: 6, sugar: 3, icon: "fa-seedling" },
            { id: 20, name: "Rau muống", category: "vegetables", calories: 25, protein: 2, carb: 5, fat: 0.5, fiber: 2, sugar: 1, icon: "fa-leaf" },
            { id: 21, name: "Rau cải", category: "vegetables", calories: 20, protein: 1.5, carb: 4, fat: 0.3, fiber: 2.5, sugar: 1, icon: "fa-leaf" },
            { id: 22, name: "Bắp cải", category: "vegetables", calories: 25, protein: 1.3, carb: 6, fat: 0.1, fiber: 2.5, sugar: 3.2, icon: "fa-leaf" },
            { id: 23, name: "Súp lơ", category: "vegetables", calories: 25, protein: 2, carb: 5, fat: 0.3, fiber: 2, sugar: 1.9, icon: "fa-tree" },
            { id: 24, name: "Cà rốt", category: "vegetables", calories: 41, protein: 0.9, carb: 10, fat: 0.2, fiber: 2.8, sugar: 4.7, icon: "fa-carrot" },
            { id: 25, name: "Khoai tây", category: "vegetables", calories: 77, protein: 2, carb: 17, fat: 0.1, fiber: 2.2, sugar: 0.8, icon: "fa-potato" },
            { id: 26, name: "Khoai lang", category: "vegetables", calories: 86, protein: 1.6, carb: 20, fat: 0.1, fiber: 3, sugar: 4.2, icon: "fa-potato" },
            { id: 27, name: "Cà chua", category: "vegetables", calories: 18, protein: 0.9, carb: 3.9, fat: 0.2, fiber: 1.2, sugar: 2.6, icon: "fa-apple-alt" },
            { id: 28, name: "Dưa chuột", category: "vegetables", calories: 15, protein: 0.7, carb: 3.6, fat: 0.1, fiber: 0.5, sugar: 1.7, icon: "fa-seedling" },
            { id: 29, name: "Ớt chuông", category: "vegetables", calories: 31, protein: 1, carb: 6, fat: 0.3, fiber: 2.1, sugar: 4.2, icon: "fa-pepper-hot" },
            { id: 30, name: "Nấm", category: "vegetables", calories: 22, protein: 3.1, carb: 3.3, fat: 0.3, fiber: 1, sugar: 2, icon: "fa-mushroom" },
            { id: 31, name: "Chuối", category: "fruits", calories: 89, protein: 1.1, carb: 23, fat: 0.3, fiber: 2.6, sugar: 12, icon: "fa-apple-alt" },
            { id: 32, name: "Táo", category: "fruits", calories: 52, protein: 0.3, carb: 14, fat: 0.2, fiber: 2.4, sugar: 10, icon: "fa-apple-alt" },
            { id: 33, name: "Cam", category: "fruits", calories: 47, protein: 0.9, carb: 12, fat: 0.1, fiber: 2.4, sugar: 9, icon: "fa-apple-alt" },
            { id: 34, name: "Xoài", category: "fruits", calories: 60, protein: 0.8, carb: 15, fat: 0.4, fiber: 1.6, sugar: 14, icon: "fa-apple-alt" },
            { id: 35, name: "Dưa hấu", category: "fruits", calories: 30, protein: 0.6, carb: 8, fat: 0.2, fiber: 0.4, sugar: 6, icon: "fa-apple-alt" },
            { id: 36, name: "Dứa", category: "fruits", calories: 50, protein: 0.5, carb: 13, fat: 0.1, fiber: 1.4, sugar: 10, icon: "fa-apple-alt" },
            { id: 37, name: "Nho", category: "fruits", calories: 69, protein: 0.7, carb: 18, fat: 0.2, fiber: 0.9, sugar: 16, icon: "fa-apple-alt" },
            { id: 38, name: "Dâu tây", category: "fruits", calories: 32, protein: 0.7, carb: 7.7, fat: 0.3, fiber: 2, sugar: 4.9, icon: "fa-apple-alt" },
            { id: 39, name: "Sữa tươi", category: "dairy", calories: 61, protein: 3.2, carb: 4.8, fat: 3.3, fiber: 0, sugar: 5.1, icon: "fa-wine-bottle" },
            { id: 40, name: "Sữa chua", category: "dairy", calories: 59, protein: 3.5, carb: 4.7, fat: 3.3, fiber: 0, sugar: 4.7, icon: "fa-wine-bottle" },
            { id: 41, name: "Phô mai", category: "dairy", calories: 402, protein: 25, carb: 1.3, fat: 33, fiber: 0, sugar: 0.5, icon: "fa-cheese" },
            { id: 42, name: "Sữa đậu nành", category: "beverages", calories: 54, protein: 3.3, carb: 6, fat: 1.8, fiber: 0.6, sugar: 4, icon: "fa-glass-whiskey" },
            { id: 43, name: "Nước cam", category: "beverages", calories: 45, protein: 0.7, carb: 10, fat: 0.2, fiber: 0.2, sugar: 8, icon: "fa-glass-whiskey" },
            { id: 44, name: "Cà phê đen", category: "beverages", calories: 2, protein: 0.3, carb: 0, fat: 0, fiber: 0, sugar: 0, icon: "fa-coffee" },
            { id: 45, name: "Trà xanh", category: "beverages", calories: 1, protein: 0.2, carb: 0.2, fat: 0, fiber: 0, sugar: 0, icon: "fa-mug-hot" },
            { id: 46, name: "Nước lọc", category: "beverages", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 0, sugar: 0, icon: "fa-tint" },
            { id: 47, name: "Bia", category: "beverages", calories: 43, protein: 0.5, carb: 3.6, fat: 0, fiber: 0, sugar: 0, icon: "fa-beer" },
            { id: 48, name: "Rượu vang", category: "beverages", calories: 83, protein: 0.1, carb: 2.6, fat: 0, fiber: 0, sugar: 0.8, icon: "fa-wine-glass" },
            { id: 49, name: "Mì tôm", category: "grains", calories: 188, protein: 4, carb: 27, fat: 7, fiber: 1, sugar: 0.5, icon: "fa-utensils" },
            { id: 50, name: "Bánh chưng", category: "vietnamese", calories: 181, protein: 4.8, carb: 32, fat: 3.8, fiber: 1.2, sugar: 0.5, icon: "fa-utensils" },
            { id: 51, name: "Chả giò", category: "vietnamese", calories: 250, protein: 8, carb: 20, fat: 15, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 52, name: "Gỏi cuốn", category: "vietnamese", calories: 120, protein: 6, carb: 18, fat: 2, fiber: 1.5, sugar: 2, icon: "fa-utensils" },
            { id: 53, name: "Bún riêu", category: "vietnamese", calories: 380, protein: 20, carb: 50, fat: 10, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 54, name: "Hủ tiếu", category: "vietnamese", calories: 320, protein: 18, carb: 45, fat: 8, fiber: 2, sugar: 2, icon: "fa-utensils" },
            { id: 55, name: "Bánh canh", category: "vietnamese", calories: 290, protein: 15, carb: 40, fat: 7, fiber: 1.5, sugar: 1, icon: "fa-utensils" },
            { id: 56, name: "Cháo", category: "vietnamese", calories: 150, protein: 8, carb: 25, fat: 2, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 57, name: "Bò lúc lắc", category: "vietnamese", calories: 280, protein: 25, carb: 10, fat: 16, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 58, name: "Cá kho tộ", category: "vietnamese", calories: 220, protein: 22, carb: 8, fat: 10, fiber: 1, sugar: 5, icon: "fa-utensils" },
            { id: 59, name: "Thịt kho tàu", category: "vietnamese", calories: 320, protein: 20, carb: 15, fat: 20, fiber: 1, sugar: 8, icon: "fa-utensils" },
            { id: 60, name: "Canh chua", category: "vietnamese", calories: 80, protein: 8, carb: 10, fat: 2, fiber: 2, sugar: 4, icon: "fa-utensils" },
            { id: 61, name: "Rau muống xào", category: "vietnamese", calories: 120, protein: 4, carb: 8, fat: 8, fiber: 3, sugar: 2, icon: "fa-utensils" },
            { id: 62, name: "Đậu phụ sốt cà", category: "vietnamese", calories: 150, protein: 10, carb: 12, fat: 7, fiber: 2, sugar: 5, icon: "fa-utensils" },
            { id: 63, name: "Nem rán", category: "vietnamese", calories: 280, protein: 12, carb: 25, fat: 14, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 64, name: "Bánh bao", category: "vietnamese", calories: 200, protein: 6, carb: 35, fat: 4, fiber: 1, sugar: 5, icon: "fa-utensils" },
            { id: 65, name: "Xôi", category: "vietnamese", calories: 240, protein: 5, carb: 45, fat: 5, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 66, name: "Bánh mì pate", category: "vietnamese", calories: 350, protein: 12, carb: 40, fat: 15, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 67, name: "Bánh cuốn", category: "vietnamese", calories: 180, protein: 8, carb: 30, fat: 3, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 68, name: "Bánh ướt", category: "vietnamese", calories: 160, protein: 4, carb: 32, fat: 1, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 69, name: "Bánh bèo", category: "vietnamese", calories: 140, protein: 3, carb: 28, fat: 2, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 70, name: "Bánh nậm", category: "vietnamese", calories: 150, protein: 5, carb: 25, fat: 4, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 71, name: "Bánh bột lọc", category: "vietnamese", calories: 170, protein: 4, carb: 35, fat: 2, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 72, name: "Chè", category: "vietnamese", calories: 180, protein: 2, carb: 40, fat: 2, fiber: 1, sugar: 25, icon: "fa-utensils" },
            { id: 73, name: "Sữa chua nếp cẩm", category: "vietnamese", calories: 200, protein: 5, carb: 35, fat: 4, fiber: 1, sugar: 20, icon: "fa-utensils" },
            { id: 74, name: "Bánh flan", category: "vietnamese", calories: 150, protein: 5, carb: 20, fat: 6, fiber: 0, sugar: 18, icon: "fa-utensils" },
            { id: 75, name: "Kem", category: "vietnamese", calories: 207, protein: 3.5, carb: 24, fat: 11, fiber: 0, sugar: 21, icon: "fa-ice-cream" },
            { id: 76, name: "Sữa đặc", category: "dairy", calories: 321, protein: 7.9, carb: 54, fat: 9, fiber: 0, sugar: 54, icon: "fa-wine-bottle" },
            { id: 77, name: "Sữa tươi không đường", category: "dairy", calories: 61, protein: 3.2, carb: 4.8, fat: 3.3, fiber: 0, sugar: 5.1, icon: "fa-wine-bottle" },
            { id: 78, name: "Sữa chua Hy Lạp", category: "dairy", calories: 59, protein: 10, carb: 3.6, fat: 0.4, fiber: 0, sugar: 3.2, icon: "fa-wine-bottle" },
            { id: 79, name: "Phô mai tươi", category: "dairy", calories: 342, protein: 11, carb: 4.1, fat: 31, fiber: 0, sugar: 3.2, icon: "fa-cheese" },
            { id: 80, name: "Bơ", category: "dairy", calories: 717, protein: 0.9, carb: 0.1, fat: 81, fiber: 0, sugar: 0.1, icon: "fa-cheese" },
            { id: 81, name: "Mật ong", category: "grains", calories: 304, protein: 0.3, carb: 82, fat: 0, fiber: 0.2, sugar: 82, icon: "fa-honey-pot" },
            { id: 82, name: "Đường", category: "grains", calories: 387, protein: 0, carb: 100, fat: 0, fiber: 0, sugar: 100, icon: "fa-cube" },
            { id: 83, name: "Muối", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 0, sugar: 0, icon: "fa-cube" },
            { id: 84, name: "Dầu ăn", category: "grains", calories: 884, protein: 0, carb: 0, fat: 100, fiber: 0, sugar: 0, icon: "fa-tint" },
            { id: 85, name: "Mỡ lợn", category: "grains", calories: 902, protein: 0, carb: 0, fat: 100, fiber: 0, sugar: 0, icon: "fa-bacon" },
            { id: 86, name: "Nước mắm", category: "grains", calories: 10, protein: 2, carb: 0, fat: 0, fiber: 0, sugar: 0, icon: "fa-tint" },
            { id: 87, name: "Xì dầu", category: "grains", calories: 53, protein: 8, carb: 4, fat: 0, fiber: 0, sugar: 1, icon: "fa-tint" },
            { id: 88, name: "Tương ớt", category: "grains", calories: 15, protein: 0.8, carb: 3, fat: 0, fiber: 0.3, sugar: 2, icon: "fa-pepper-hot" },
            { id: 89, name: "Mayonnaise", category: "grains", calories: 700, protein: 1, carb: 2, fat: 75, fiber: 0, sugar: 1, icon: "fa-utensils" },
            { id: 90, name: "Tương cà", category: "grains", calories: 101, protein: 1.7, carb: 25, fat: 0.3, fiber: 0.3, sugar: 22, icon: "fa-utensils" },
            { id: 91, name: "Mì Ý", category: "grains", calories: 158, protein: 5.8, carb: 31, fat: 0.9, fiber: 1.8, sugar: 0.6, icon: "fa-utensils" },
            { id: 92, name: "Bánh quy", category: "grains", calories: 502, protein: 6, carb: 67, fat: 24, fiber: 2, sugar: 20, icon: "fa-cookie" },
            { id: 93, name: "Chocolate", category: "grains", calories: 546, protein: 4.9, carb: 61, fat: 31, fiber: 7, sugar: 48, icon: "fa-candy-cane" },
            { id: 94, name: "Kẹo", category: "grains", calories: 385, protein: 0, carb: 98, fat: 0, fiber: 0, sugar: 98, icon: "fa-candy-cane" },
            { id: 95, name: "Bỏng ngô", category: "grains", calories: 387, protein: 13, carb: 78, fat: 5, fiber: 15, sugar: 0.9, icon: "fa-popcorn" },
            { id: 96, name: "Khoai tây chiên", category: "grains", calories: 312, protein: 3.4, carb: 41, fat: 15, fiber: 3.8, sugar: 0.3, icon: "fa-potato" },
            { id: 97, name: "Pizza", category: "grains", calories: 266, protein: 11, carb: 33, fat: 10, fiber: 2.3, sugar: 3.6, icon: "fa-pizza-slice" },
            { id: 98, name: "Hamburger", category: "grains", calories: 295, protein: 17, carb: 34, fat: 10, fiber: 2, sugar: 6, icon: "fa-hamburger" },
            { id: 99, name: "Hotdog", category: "grains", calories: 290, protein: 10, carb: 18, fat: 18, fiber: 0.5, sugar: 3, icon: "fa-hotdog" },
            { id: 100, name: "Sushi", category: "grains", calories: 150, protein: 7, carb: 28, fat: 0.5, fiber: 0.5, sugar: 0, icon: "fa-utensils" },
            { id: 101, name: "Tempura", category: "grains", calories: 250, protein: 8, carb: 20, fat: 15, fiber: 1, sugar: 1, icon: "fa-utensils" },
            { id: 102, name: "Ramen", category: "grains", calories: 400, protein: 15, carb: 60, fat: 10, fiber: 2, sugar: 3, icon: "fa-utensils" },
            { id: 103, name: "Dimsum", category: "grains", calories: 80, protein: 4, carb: 10, fat: 3, fiber: 0.5, sugar: 1, icon: "fa-utensils" },
            { id: 104, name: "Bánh bao nhân thịt", category: "grains", calories: 200, protein: 8, carb: 30, fat: 5, fiber: 1, sugar: 3, icon: "fa-utensils" },
            { id: 105, name: "Bánh bao chay", category: "grains", calories: 150, protein: 4, carb: 28, fat: 2, fiber: 1, sugar: 2, icon: "fa-utensils" },
            { id: 106, name: "Bánh mì sandwich", category: "grains", calories: 250, protein: 9, carb: 45, fat: 4, fiber: 2, sugar: 5, icon: "fa-bread-slice" },
            { id: 107, name: "Bánh mì baguette", category: "grains", calories: 270, protein: 9, carb: 52, fat: 1, fiber: 2, sugar: 3, icon: "fa-bread-slice" },
            { id: 108, name: "Bánh croissant", category: "grains", calories: 406, protein: 8, carb: 45, fat: 21, fiber: 2.6, sugar: 11, icon: "fa-bread-slice" },
            { id: 109, name: "Bánh muffin", category: "grains", calories: 377, protein: 4.5, carb: 53, fat: 16, fiber: 1, sugar: 31, icon: "fa-cupcake" },
            { id: 110, name: "Bánh cupcake", category: "grains", calories: 305, protein: 3, carb: 45, fat: 13, fiber: 0.7, sugar: 33, icon: "fa-cupcake" },
            { id: 111, name: "Bánh donut", category: "grains", calories: 452, protein: 5, carb: 51, fat: 25, fiber: 1.7, sugar: 25, icon: "fa-donut" },
            { id: 112, name: "Bánh tiramisu", category: "grains", calories: 350, protein: 6, carb: 45, fat: 16, fiber: 1, sugar: 30, icon: "fa-cake" },
            { id: 113, name: "Bánh cheesecake", category: "grains", calories: 321, protein: 5.5, carb: 25, fat: 23, fiber: 0.5, sugar: 21, icon: "fa-cake" },
            { id: 114, name: "Bánh chocolate", category: "grains", calories: 371, protein: 5, carb: 53, fat: 16, fiber: 3, sugar: 38, icon: "fa-cake" },
            { id: 115, name: "Bánh flan", category: "grains", calories: 145, protein: 5, carb: 20, fat: 5, fiber: 0, sugar: 18, icon: "fa-cake" },
            { id: 116, name: "Bánh pudding", category: "grains", calories: 120, protein: 4, carb: 20, fat: 2, fiber: 0, sugar: 15, icon: "fa-cake" },
            { id: 117, name: "Bánh mousse", category: "grains", calories: 200, protein: 4, carb: 25, fat: 10, fiber: 0, sugar: 22, icon: "fa-cake" },
            { id: 118, name: "Bánh su kem", category: "grains", calories: 300, protein: 5, carb: 35, fat: 15, fiber: 1, sugar: 25, icon: "fa-cake" },
            { id: 119, name: "Bánh plan", category: "grains", calories: 150, protein: 5, carb: 20, fat: 6, fiber: 0, sugar: 18, icon: "fa-cake" },
            { id: 120, name: "Bánh crepe", category: "grains", calories: 90, protein: 3, carb: 12, fat: 3, fiber: 0.5, sugar: 4, icon: "fa-cake" },
            { id: 121, name: "Bánh waffle", category: "grains", calories: 291, protein: 8, carb: 38, fat: 12, fiber: 2, sugar: 5, icon: "fa-cake" },
            { id: 122, name: "Bánh pancake", category: "grains", calories: 227, protein: 6, carb: 28, fat: 9, fiber: 1, sugar: 6, icon: "fa-cake" },
            { id: 123, name: "Bánh French toast", category: "grains", calories: 229, protein: 7, carb: 25, fat: 11, fiber: 1, sugar: 6, icon: "fa-bread-slice" },
            { id: 124, name: "Bánh mì nướng bơ", category: "grains", calories: 313, protein: 7, carb: 38, fat: 15, fiber: 2, sugar: 4, icon: "fa-bread-slice" },
            { id: 125, name: "Bánh mì phô mai", category: "grains", calories: 350, protein: 12, carb: 35, fat: 18, fiber: 2, sugar: 3, icon: "fa-bread-slice" },
            { id: 126, name: "Bánh mì thịt nguội", category: "grains", calories: 320, protein: 15, carb: 40, fat: 12, fiber: 2, sugar: 4, icon: "fa-bread-slice" },
            { id: 127, name: "Bánh mì trứng", category: "grains", calories: 280, protein: 12, carb: 30, fat: 12, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 128, name: "Bánh mì cá hộp", category: "grains", calories: 290, protein: 14, carb: 32, fat: 12, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 129, name: "Bánh mì chả lụa", category: "grains", calories: 310, protein: 13, carb: 38, fat: 12, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 130, name: "Bánh mì thịt xiên", category: "grains", calories: 330, protein: 15, carb: 35, fat: 14, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 131, name: "Bánh mì xíu mại", category: "grains", calories: 320, protein: 14, carb: 36, fat: 13, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 132, name: "Bánh mì chà bông", category: "grains", calories: 300, protein: 12, carb: 40, fat: 10, fiber: 1, sugar: 4, icon: "fa-bread-slice" },
            { id: 133, name: "Bánh mì pate chả", category: "grains", calories: 340, protein: 13, carb: 38, fat: 15, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 134, name: "Bánh mì thập cẩm", category: "grains", calories: 360, protein: 16, carb: 42, fat: 14, fiber: 2, sugar: 4, icon: "fa-bread-slice" },
            { id: 135, name: "Bánh mì đặc biệt", category: "grains", calories: 380, protein: 18, carb: 45, fat: 15, fiber: 2, sugar: 4, icon: "fa-bread-slice" },
            { id: 136, name: "Bánh mì không", category: "grains", calories: 265, protein: 9, carb: 49, fat: 3.2, fiber: 2.7, sugar: 5, icon: "fa-bread-slice" },
            { id: 137, name: "Bánh mì ốp la", category: "grains", calories: 320, protein: 15, carb: 35, fat: 14, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 138, name: "Bánh mì trứng ốp la", category: "grains", calories: 340, protein: 16, carb: 36, fat: 15, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 139, name: "Bánh mì thịt nướng", category: "grains", calories: 350, protein: 18, carb: 38, fat: 14, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 140, name: "Bánh mì gà nướng", category: "grains", calories: 330, protein: 20, carb: 35, fat: 12, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 141, name: "Bánh mì heo quay", category: "grains", calories: 380, protein: 16, carb: 40, fat: 18, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
            { id: 142, name: "Bánh mì bò nướng", category: "grains", calories: 370, protein: 22, carb: 38, fat: 16, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 143, name: "Bánh mì cá nướng", category: "grains", calories: 320, protein: 18, carb: 35, fat: 12, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 144, name: "Bánh mì tôm nướng", category: "grains", calories: 310, protein: 16, carb: 34, fat: 12, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 145, name: "Bánh mì mực nướng", category: "grains", calories: 300, protein: 15, carb: 33, fat: 11, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 146, name: "Bánh mì chả cá", category: "grains", calories: 290, protein: 14, carb: 32, fat: 10, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 147, name: "Bánh mì chả cua", category: "grains", calories: 280, protein: 13, carb: 31, fat: 9, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 148, name: "Bánh mì chả mực", category: "grains", calories: 270, protein: 12, carb: 30, fat: 8, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 149, name: "Bánh mì chả tôm", category: "grains", calories: 260, protein: 11, carb: 29, fat: 7, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 150, name: "Bánh mì chả lụa", category: "grains", calories: 250, protein: 10, carb: 28, fat: 6, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 151, name: "Bánh mì chả bò", category: "grains", calories: 240, protein: 9, carb: 27, fat: 5, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 152, name: "Bánh mì chả heo", category: "grains", calories: 230, protein: 8, carb: 26, fat: 4, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 153, name: "Bánh mì chả gà", category: "grains", calories: 220, protein: 7, carb: 25, fat: 3, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 154, name: "Bánh mì chả cá", category: "grains", calories: 210, protein: 6, carb: 24, fat: 2, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 155, name: "Bánh mì chả mực", category: "grains", calories: 200, protein: 5, carb: 23, fat: 1, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 156, name: "Bánh mì chả tôm", category: "grains", calories: 190, protein: 4, carb: 22, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 157, name: "Bánh mì chả cua", category: "grains", calories: 180, protein: 3, carb: 21, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 158, name: "Bánh mì chả lụa", category: "grains", calories: 170, protein: 2, carb: 20, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 159, name: "Bánh mì chả bò", category: "grains", calories: 160, protein: 1, carb: 19, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 160, name: "Bánh mì chả heo", category: "grains", calories: 150, protein: 0, carb: 18, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 161, name: "Bánh mì chả gà", category: "grains", calories: 140, protein: 0, carb: 17, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 162, name: "Bánh mì chả cá", category: "grains", calories: 130, protein: 0, carb: 16, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 163, name: "Bánh mì chả mực", category: "grains", calories: 120, protein: 0, carb: 15, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 164, name: "Bánh mì chả tôm", category: "grains", calories: 110, protein: 0, carb: 14, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 165, name: "Bánh mì chả cua", category: "grains", calories: 100, protein: 0, carb: 13, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 166, name: "Bánh mì chả lụa", category: "grains", calories: 90, protein: 0, carb: 12, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 167, name: "Bánh mì chả bò", category: "grains", calories: 80, protein: 0, carb: 11, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 168, name: "Bánh mì chả heo", category: "grains", calories: 70, protein: 0, carb: 10, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 169, name: "Bánh mì chả gà", category: "grains", calories: 60, protein: 0, carb: 9, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 170, name: "Bánh mì chả cá", category: "grains", calories: 50, protein: 0, carb: 8, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 171, name: "Bánh mì chả mực", category: "grains", calories: 40, protein: 0, carb: 7, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 172, name: "Bánh mì chả tôm", category: "grains", calories: 30, protein: 0, carb: 6, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 173, name: "Bánh mì chả cua", category: "grains", calories: 20, protein: 0, carb: 5, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 174, name: "Bánh mì chả lụa", category: "grains", calories: 10, protein: 0, carb: 4, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 175, name: "Bánh mì chả bò", category: "grains", calories: 5, protein: 0, carb: 3, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 176, name: "Bánh mì chả heo", category: "grains", calories: 2, protein: 0, carb: 2, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 177, name: "Bánh mì chả gà", category: "grains", calories: 1, protein: 0, carb: 1, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 178, name: "Bánh mì chả cá", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 179, name: "Bánh mì chả mực", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 180, name: "Bánh mì chả tôm", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 181, name: "Bánh mì chả cua", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 182, name: "Bánh mì chả lụa", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 183, name: "Bánh mì chả bò", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 184, name: "Bánh mì chả heo", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 185, name: "Bánh mì chả gà", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 186, name: "Bánh mì chả cá", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 187, name: "Bánh mì chả mực", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 188, name: "Bánh mì chả tôm", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 189, name: "Bánh mì chả cua", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 190, name: "Bánh mì chả lụa", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 191, name: "Bánh mì chả bò", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 192, name: "Bánh mì chả heo", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 193, name: "Bánh mì chả gà", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 194, name: "Bánh mì chả cá", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 195, name: "Bánh mì chả mực", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 196, name: "Bánh mì chả tôm", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 197, name: "Bánh mì chả cua", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 198, name: "Bánh mì chả lụa", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 199, name: "Bánh mì chả bò", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
            { id: 200, name: "Bánh mì chả heo", category: "grains", calories: 0, protein: 0, carb: 0, fat: 0, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
        
        { id: 251, name: "Cá lóc nướng trui", category: "vietnamese", calories: 185, protein: 26, carb: 0, fat: 8, fiber: 0, sugar: 0, icon: "fa-fish" },
        { id: 252, name: "Cá basa nướng giấy bạc", category: "vietnamese", calories: 195, protein: 22, carb: 0, fat: 11, fiber: 0, sugar: 0, icon: "fa-fish" },
        { id: 253, name: "Cá diêu hồng hấp xì dầu", category: "vietnamese", calories: 128, protein: 20, carb: 0, fat: 5, fiber: 0, sugar: 0, icon: "fa-fish" },
        { id: 254, name: "Cá thu sốt cà chua", category: "vietnamese", calories: 220, protein: 23, carb: 8, fat: 11, fiber: 1, sugar: 4, icon: "fa-fish" },
        { id: 255, name: "Cá bống kho tiêu", category: "vietnamese", calories: 150, protein: 18, carb: 5, fat: 6, fiber: 0, sugar: 3, icon: "fa-fish" },
        { id: 256, name: "Tôm hấp nước dừa", category: "vietnamese", calories: 120, protein: 20, carb: 3, fat: 3, fiber: 0, sugar: 2, icon: "fa-shrimp" },
        { id: 257, name: "Tôm rang muối ớt", category: "vietnamese", calories: 140, protein: 22, carb: 2, fat: 5, fiber: 0, sugar: 1, icon: "fa-shrimp" },
        { id: 258, name: "Mực xào chua ngọt", category: "vietnamese", calories: 180, protein: 18, carb: 12, fat: 6, fiber: 1, sugar: 8, icon: "fa-fish" },
        { id: 259, name: "Mực nướng sa tế", category: "vietnamese", calories: 160, protein: 20, carb: 5, fat: 7, fiber: 0, sugar: 3, icon: "fa-fish" },
        { id: 260, name: "Nghêu hấp xả", category: "vietnamese", calories: 90, protein: 15, carb: 3, fat: 2, fiber: 0, sugar: 1, icon: "fa-fish" },
        { id: 261, name: "Sò huyết nướng mỡ hành", category: "vietnamese", calories: 130, protein: 18, carb: 4, fat: 5, fiber: 0, sugar: 1, icon: "fa-fish" },
        { id: 262, name: "Ốc hương xào bơ tỏi", category: "vietnamese", calories: 180, protein: 16, carb: 6, fat: 10, fiber: 0, sugar: 2, icon: "fa-fish" },
        { id: 263, name: "Cua biển hấp bia", category: "vietnamese", calories: 140, protein: 25, carb: 1, fat: 4, fiber: 0, sugar: 0, icon: "fa-fish" },
        { id: 264, name: "Cua rang me", category: "vietnamese", calories: 190, protein: 22, carb: 8, fat: 8, fiber: 0, sugar: 5, icon: "fa-fish" },
        { id: 265, name: "Ghẹ hấp nước dừa", category: "vietnamese", calories: 130, protein: 23, carb: 1, fat: 4, fiber: 0, sugar: 0, icon: "fa-fish" },
        { id: 266, name: "Lẩu hải sản chua cay", category: "vietnamese", calories: 280, protein: 25, carb: 15, fat: 12, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 267, name: "Lẩu Thái tom yum", category: "vietnamese", calories: 320, protein: 22, carb: 20, fat: 18, fiber: 3, sugar: 6, icon: "fa-utensils" },
        { id: 268, name: "Lẩu nấm chay", category: "vietnamese", calories: 180, protein: 12, carb: 15, fat: 8, fiber: 4, sugar: 3, icon: "fa-utensils" },
        { id: 269, name: "Lẩu gà lá giang", category: "vietnamese", calories: 250, protein: 20, carb: 12, fat: 12, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 270, name: "Lẩu bò nhúng dấm", category: "vietnamese", calories: 300, protein: 25, carb: 10, fat: 18, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 271, name: "Gỏi cuốn tôm thịt", category: "vietnamese", calories: 140, protein: 8, carb: 20, fat: 3, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 272, name: "Gỏi ngó sen tôm thịt", category: "vietnamese", calories: 160, protein: 10, carb: 18, fat: 5, fiber: 3, sugar: 6, icon: "fa-utensils" },
        { id: 273, name: "Gỏi đu đủ bò khô", category: "vietnamese", calories: 180, protein: 12, carb: 20, fat: 6, fiber: 3, sugar: 8, icon: "fa-utensils" },
        { id: 274, name: "Gỏi xoài tôm khô", category: "vietnamese", calories: 150, protein: 8, carb: 22, fat: 4, fiber: 2, sugar: 12, icon: "fa-utensils" },
        { id: 275, name: "Nộm hoa chuối", category: "vietnamese", calories: 120, protein: 6, carb: 18, fat: 3, fiber: 3, sugar: 6, icon: "fa-utensils" },
        { id: 276, name: "Nộm su hào cà rốt", category: "vietnamese", calories: 100, protein: 4, carb: 16, fat: 2, fiber: 3, sugar: 8, icon: "fa-utensils" },
        { id: 277, name: "Nộm đu đủ bò", category: "vietnamese", calories: 110, protein: 5, carb: 17, fat: 2, fiber: 2, sugar: 9, icon: "fa-utensils" },
        { id: 278, name: "Gỏi bò tái chanh", category: "vietnamese", calories: 200, protein: 18, carb: 15, fat: 8, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 279, name: "Gỏi gà xé phay", category: "vietnamese", calories: 180, protein: 16, carb: 12, fat: 7, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 280, name: "Gỏi vịt da giòn", category: "vietnamese", calories: 220, protein: 17, carb: 14, fat: 10, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 281, name: "Cháo lòng tiết", category: "vietnamese", calories: 280, protein: 18, carb: 35, fat: 8, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 282, name: "Cháo gà ác", category: "vietnamese", calories: 220, protein: 20, carb: 25, fat: 6, fiber: 1, sugar: 1, icon: "fa-utensils" },
        { id: 283, name: "Cháo vịt xiêm", category: "vietnamese", calories: 240, protein: 18, carb: 28, fat: 8, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 284, name: "Cháo cá lóc", category: "vietnamese", calories: 200, protein: 22, carb: 22, fat: 5, fiber: 1, sugar: 1, icon: "fa-utensils" },
        { id: 285, name: "Cháo tôm sú", category: "vietnamese", calories: 190, protein: 20, carb: 20, fat: 4, fiber: 1, sugar: 1, icon: "fa-utensils" },
        { id: 286, name: "Cháo sườn sụn", category: "vietnamese", calories: 260, protein: 16, carb: 32, fat: 8, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 287, name: "Cháo bò băm", category: "vietnamese", calories: 280, protein: 22, carb: 30, fat: 10, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 288, name: "Cháo hải sản tổng hợp", category: "vietnamese", calories: 240, protein: 20, carb: 25, fat: 8, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 289, name: "Cháo dinh dưỡng trẻ em", category: "vietnamese", calories: 180, protein: 12, carb: 25, fat: 4, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 290, name: "Cháo đậu xanh thịt băm", category: "vietnamese", calories: 160, protein: 8, carb: 28, fat: 3, fiber: 3, sugar: 5, icon: "fa-utensils" },
        { id: 291, name: "Cháo hạt sen tim cật", category: "vietnamese", calories: 150, protein: 6, carb: 26, fat: 2, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 292, name: "Cháo yến mạch bí đỏ", category: "grains", calories: 140, protein: 5, carb: 23, fat: 2, fiber: 4, sugar: 1, icon: "fa-bowl-rice" },
        { id: 293, name: "Cháo quinoa hạt chia", category: "grains", calories: 120, protein: 4, carb: 21, fat: 2, fiber: 3, sugar: 1, icon: "fa-bowl-rice" },
        { id: 294, name: "Cơm gà Hải Nam", category: "vietnamese", calories: 580, protein: 28, carb: 75, fat: 18, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 295, name: "Cơm gà xối mỡ", category: "vietnamese", calories: 620, protein: 26, carb: 78, fat: 22, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 296, name: "Cơm gà luộc", category: "vietnamese", calories: 520, protein: 30, carb: 70, fat: 12, fiber: 2, sugar: 1, icon: "fa-utensils" },
        { id: 297, name: "Cơm gà rang", category: "vietnamese", calories: 580, protein: 25, carb: 72, fat: 20, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 298, name: "Cơm gà chiên giòn", category: "vietnamese", calories: 650, protein: 24, carb: 68, fat: 28, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 299, name: "Cơm gà nướng", category: "vietnamese", calories: 600, protein: 28, carb: 70, fat: 22, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 300, name: "Cơm gà xé phay", category: "vietnamese", calories: 540, protein: 26, carb: 72, fat: 16, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 301, name: "Cơm gà quay", category: "vietnamese", calories: 620, protein: 25, carb: 74, fat: 24, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 302, name: "Cơm gà tiềm thuốc bắc", category: "vietnamese", calories: 580, protein: 27, carb: 70, fat: 20, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 303, name: "Cơm gà sốt teriyaki", category: "vietnamese", calories: 590, protein: 26, carb: 76, fat: 18, fiber: 2, sugar: 8, icon: "fa-utensils" },
        { id: 304, name: "Cơm gà sốt nấm đông cô", category: "vietnamese", calories: 560, protein: 24, carb: 72, fat: 16, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 305, name: "Cơm gà sốt cà chua", category: "vietnamese", calories: 550, protein: 23, carb: 70, fat: 15, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 306, name: "Cơm gà sốt tiêu đen", category: "vietnamese", calories: 570, protein: 25, carb: 71, fat: 17, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 307, name: "Cơm gà sốt chua ngọt", category: "vietnamese", calories: 590, protein: 24, carb: 75, fat: 16, fiber: 2, sugar: 10, icon: "fa-utensils" },
        { id: 308, name: "Cơm gà sốt mayonnaise", category: "vietnamese", calories: 630, protein: 22, carb: 68, fat: 28, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 309, name: "Cơm gà sốt phô mai", category: "vietnamese", calories: 650, protein: 26, carb: 65, fat: 30, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 310, name: "Cơm gà sốt bơ tỏi", category: "vietnamese", calories: 610, protein: 24, carb: 70, fat: 24, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 311, name: "Cơm gà sốt hành", category: "vietnamese", calories: 580, protein: 25, carb: 72, fat: 18, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 312, name: "Cơm gà sốt gừng", category: "vietnamese", calories: 570, protein: 26, carb: 71, fat: 16, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 313, name: "Cơm gà sốt nước tương", category: "vietnamese", calories: 560, protein: 27, carb: 70, fat: 14, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 314, name: "Cơm gà sốt mật ong", category: "vietnamese", calories: 600, protein: 24, carb: 74, fat: 18, fiber: 2, sugar: 12, icon: "fa-utensils" },
        { id: 315, name: "Cơm gà sốt cam", category: "vietnamese", calories: 580, protein: 23, carb: 73, fat: 16, fiber: 2, sugar: 10, icon: "fa-utensils" },
        { id: 316, name: "Cơm gà sốt chanh dây", category: "vietnamese", calories: 550, protein: 25, carb: 69, fat: 14, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 317, name: "Cơm gà sốt ớt hiểm", category: "vietnamese", calories: 570, protein: 26, carb: 70, fat: 16, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 318, name: "Cơm gà sốt sa tế tôm", category: "vietnamese", calories: 590, protein: 25, carb: 71, fat: 18, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 319, name: "Cơm gà sốt curry Ấn Độ", category: "vietnamese", calories: 610, protein: 24, carb: 72, fat: 20, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 320, name: "Cơm gà sốt cà ri Nhật", category: "vietnamese", calories: 600, protein: 23, carb: 73, fat: 19, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 321, name: "Cơm gà sốt Thái xanh", category: "vietnamese", calories: 590, protein: 25, carb: 70, fat: 18, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 322, name: "Cơm gà sốt chua cay Thái", category: "vietnamese", calories: 580, protein: 26, carb: 69, fat: 17, fiber: 2, sugar: 6, icon: "fa-utensils" },
        { id: 323, name: "Cơm gà sốt ngọt Hàn", category: "vietnamese", calories: 610, protein: 24, carb: 75, fat: 16, fiber: 2, sugar: 12, icon: "fa-utensils" },
        { id: 324, name: "Cơm gà sốt mặn", category: "vietnamese", calories: 570, protein: 27, carb: 68, fat: 15, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 325, name: "Cơm gà sốt chua me", category: "vietnamese", calories: 560, protein: 25, carb: 70, fat: 14, fiber: 2, sugar: 5, icon: "fa-utensils" },

        { id: 325, name: "Vịt quay Bắc Kinh", category: "chinese", calories: 450, protein: 35, carb: 20, fat: 25, fiber: 1, sugar: 5, icon: "fa-drumstick-bite" },
        { id: 326, name: "Gà Kung Pao", category: "chinese", calories: 380, protein: 28, carb: 25, fat: 18, fiber: 3, sugar: 12, icon: "fa-drumstick-bite" },
        { id: 327, name: "Tôm chiên giòn", category: "chinese", calories: 320, protein: 22, carb: 18, fat: 16, fiber: 2, sugar: 5, icon: "fa-shrimp" },
        { id: 328, name: "Mì xào giòn", category: "chinese", calories: 420, protein: 15, carb: 55, fat: 15, fiber: 3, sugar: 8, icon: "fa-utensils" },
        { id: 329, name: "Cơm chiên Dương Châu", category: "chinese", calories: 350, protein: 12, carb: 45, fat: 12, fiber: 2, sugar: 3, icon: "fa-bowl-rice" },
        { id: 330, name: "Sủi cảo", category: "chinese", calories: 280, protein: 10, carb: 35, fat: 10, fiber: 2, sugar: 2, icon: "fa-dumpling" },
        { id: 331, name: "Hoành thánh", category: "chinese", calories: 300, protein: 12, carb: 38, fat: 11, fiber: 2, sugar: 2, icon: "fa-dumpling" },
        { id: 332, name: "Bánh bao", category: "chinese", calories: 220, protein: 8, carb: 32, fat: 6, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
        { id: 333, name: "Đậu phụ Tứ Xuyên", category: "chinese", calories: 180, protein: 10, carb: 8, fat: 12, fiber: 2, sugar: 3, icon: "fa-cube" },
        { id: 334, name: "Thịt lợn xào chua ngọt", category: "chinese", calories: 320, protein: 18, carb: 25, fat: 16, fiber: 2, sugar: 15, icon: "fa-utensils" },
        { id: 335, name: "Gà xào ớt chuông", category: "chinese", calories: 280, protein: 22, carb: 12, fat: 15, fiber: 2, sugar: 6, icon: "fa-drumstick-bite" },
        { id: 336, name: "Bò xào hành tây", category: "chinese", calories: 310, protein: 25, carb: 15, fat: 17, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 337, name: "Mì hoành thánh", category: "chinese", calories: 380, protein: 18, carb: 45, fat: 12, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 338, name: "Cơm chiên tôm", category: "chinese", calories: 340, protein: 15, carb: 42, fat: 12, fiber: 2, sugar: 3, icon: "fa-bowl-rice" },
        { id: 339, name: "Cơm chiên thập cẩm", category: "chinese", calories: 360, protein: 16, carb: 44, fat: 13, fiber: 2, sugar: 4, icon: "fa-bowl-rice" },
        { id: 340, name: "Cơm chiên dương châu", category: "chinese", calories: 350, protein: 14, carb: 43, fat: 12, fiber: 2, sugar: 3, icon: "fa-bowl-rice" },
        { id: 341, name: "Cơm chiên cá mặn", category: "chinese", calories: 330, protein: 18, carb: 40, fat: 11, fiber: 2, sugar: 2, icon: "fa-bowl-rice" },
        { id: 342, name: "Cơm chiên gà", category: "chinese", calories: 340, protein: 20, carb: 38, fat: 12, fiber: 2, sugar: 3, icon: "fa-bowl-rice" },
        { id: 343, name: "Cơm chiên bò", category: "chinese", calories: 350, protein: 22, carb: 36, fat: 13, fiber: 2, sugar: 2, icon: "fa-bowl-rice" },
        { id: 344, name: "Cơm chiên hải sản", category: "chinese", calories: 320, protein: 18, carb: 35, fat: 11, fiber: 2, sugar: 2, icon: "fa-bowl-rice" },
        { id: 345, name: "Cơm chiên nấm", category: "chinese", calories: 280, protein: 8, carb: 42, fat: 8, fiber: 3, sugar: 2, icon: "fa-bowl-rice" },
        { id: 346, name: "Cơm chiên trứng", category: "chinese", calories: 300, protein: 12, carb: 38, fat: 10, fiber: 1, sugar: 1, icon: "fa-bowl-rice" },
        { id: 347, name: "Cơm chiên chay", category: "chinese", calories: 260, protein: 6, carb: 40, fat: 7, fiber: 3, sugar: 2, icon: "fa-bowl-rice" },
        { id: 348, name: "Mì xào hải sản", category: "chinese", calories: 380, protein: 20, carb: 48, fat: 12, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 349, name: "Mì xào bò", category: "chinese", calories: 390, protein: 22, carb: 46, fat: 13, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 350, name: "Mì xào gà", category: "chinese", calories: 370, protein: 20, carb: 44, fat: 11, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 351, name: "Mì xào chay", category: "chinese", calories: 320, protein: 10, carb: 50, fat: 8, fiber: 4, sugar: 3, icon: "fa-utensils" },
        { id: 352, name: "Mì xào trứng", category: "chinese", calories: 340, protein: 14, carb: 42, fat: 10, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 353, name: "Mì hoành thánh tôm", category: "chinese", calories: 360, protein: 18, carb: 40, fat: 11, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 354, name: "Mì hoành thánh thịt", category: "chinese", calories: 350, protein: 16, carb: 42, fat: 10, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 355, name: "Mì hoành thánh chay", category: "chinese", calories: 300, protein: 8, carb: 45, fat: 7, fiber: 3, sugar: 2, icon: "fa-utensils" },
        { id: 356, name: "Sủi cảo chiên", category: "chinese", calories: 320, protein: 12, carb: 32, fat: 14, fiber: 2, sugar: 2, icon: "fa-dumpling" },
        { id: 357, name: "Sủi cảo hấp", category: "chinese", calories: 280, protein: 10, carb: 30, fat: 10, fiber: 2, sugar: 1, icon: "fa-dumpling" },
        { id: 358, name: "Sủi cảo tôm", category: "chinese", calories: 290, protein: 14, carb: 28, fat: 11, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 359, name: "Sủi cảo thịt", category: "chinese", calories: 300, protein: 12, carb: 30, fat: 12, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 360, name: "Sủi cảo chay", category: "chinese", calories: 250, protein: 6, carb: 35, fat: 8, fiber: 3, sugar: 2, icon: "fa-dumpling" },
        { id: 361, name: "Hoành thánh chiên", category: "chinese", calories: 340, protein: 14, carb: 30, fat: 16, fiber: 2, sugar: 2, icon: "fa-dumpling" },
        { id: 362, name: "Hoành thánh nước", category: "chinese", calories: 280, protein: 12, carb: 25, fat: 10, fiber: 2, sugar: 1, icon: "fa-dumpling" },
        { id: 363, name: "Hoành thánh tôm", category: "chinese", calories: 290, protein: 16, carb: 22, fat: 11, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 364, name: "Hoành thánh thịt", category: "chinese", calories: 300, protein: 14, carb: 24, fat: 12, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 365, name: "Hoành thánh chay", category: "chinese", calories: 240, protein: 8, carb: 28, fat: 8, fiber: 3, sugar: 2, icon: "fa-dumpling" },
        { id: 366, name: "Bánh bao thịt", category: "chinese", calories: 250, protein: 10, carb: 30, fat: 8, fiber: 1, sugar: 3, icon: "fa-bread-slice" },
        { id: 367, name: "Bánh bao tôm", category: "chinese", calories: 240, protein: 12, carb: 28, fat: 7, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
        { id: 368, name: "Bánh bao chay", category: "chinese", calories: 200, protein: 6, carb: 35, fat: 4, fiber: 2, sugar: 3, icon: "fa-bread-slice" },
        { id: 369, name: "Bánh bao kim sa", category: "chinese", calories: 280, protein: 8, carb: 38, fat: 10, fiber: 1, sugar: 15, icon: "fa-bread-slice" },
        { id: 370, name: "Bánh bao đậu đỏ", category: "chinese", calories: 260, protein: 7, carb: 40, fat: 6, fiber: 2, sugar: 18, icon: "fa-bread-slice" },
        { id: 371, name: "Bánh bao sữa", category: "chinese", calories: 270, protein: 8, carb: 35, fat: 9, fiber: 1, sugar: 12, icon: "fa-bread-slice" },
        { id: 372, name: "Bánh bao khoai môn", category: "chinese", calories: 250, protein: 6, carb: 38, fat: 7, fiber: 2, sugar: 16, icon: "fa-bread-slice" },
        { id: 373, name: "Bánh bao matcha", category: "chinese", calories: 240, protein: 7, carb: 36, fat: 6, fiber: 2, sugar: 14, icon: "fa-bread-slice" },
        { id: 374, name: "Bánh bao socola", category: "chinese", calories: 290, protein: 8, carb: 40, fat: 10, fiber: 2, sugar: 20, icon: "fa-bread-slice" },
        { id: 375, name: "Bánh bao phô mai", category: "chinese", calories: 300, protein: 10, carb: 32, fat: 12, fiber: 1, sugar: 8, icon: "fa-bread-slice" },
        { id: 376, name: "Đậu phụ Tứ Xuyên cay", category: "chinese", calories: 200, protein: 12, carb: 10, fat: 14, fiber: 2, sugar: 4, icon: "fa-cube" },
        { id: 377, name: "Đậu phụ sốt cà", category: "chinese", calories: 180, protein: 10, carb: 12, fat: 10, fiber: 2, sugar: 6, icon: "fa-cube" },
        { id: 378, name: "Đậu phụ hấp", category: "chinese", calories: 120, protein: 8, carb: 5, fat: 8, fiber: 1, sugar: 1, icon: "fa-cube" },
        { id: 379, name: "Đậu phụ chiên", category: "chinese", calories: 220, protein: 10, carb: 8, fat: 16, fiber: 1, sugar: 2, icon: "fa-cube" },
        { id: 380, name: "Đậu phụ sốt nấm", category: "chinese", calories: 160, protein: 9, carb: 10, fat: 9, fiber: 2, sugar: 3, icon: "fa-cube" },
        { id: 381, name: "Thịt lợn xào chua ngọt", category: "chinese", calories: 340, protein: 20, carb: 28, fat: 16, fiber: 2, sugar: 18, icon: "fa-utensils" },
        { id: 382, name: "Thịt lợn xào cay", category: "chinese", calories: 320, protein: 22, carb: 15, fat: 18, fiber: 2, sugar: 8, icon: "fa-utensils" },
        { id: 383, name: "Thịt lợn xào nấm", category: "chinese", calories: 300, protein: 24, carb: 12, fat: 16, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 384, name: "Thịt lợn xào rau củ", category: "chinese", calories: 280, protein: 20, carb: 18, fat: 14, fiber: 4, sugar: 6, icon: "fa-utensils" },
        { id: 385, name: "Gà xào ớt chuông", category: "chinese", calories: 290, protein: 24, carb: 14, fat: 14, fiber: 3, sugar: 7, icon: "fa-drumstick-bite" },
        { id: 386, name: "Gà xào nấm", category: "chinese", calories: 270, protein: 26, carb: 10, fat: 12, fiber: 2, sugar: 3, icon: "fa-drumstick-bite" },
        { id: 387, name: "Gà xào rau củ", category: "chinese", calories: 260, protein: 22, carb: 16, fat: 11, fiber: 3, sugar: 5, icon: "fa-drumstick-bite" },
        { id: 388, name: "Gà xào cay", category: "chinese", calories: 300, protein: 25, carb: 12, fat: 15, fiber: 2, sugar: 6, icon: "fa-drumstick-bite" },
        { id: 389, name: "Bò xào hành tây", category: "chinese", calories: 320, protein: 28, carb: 16, fat: 16, fiber: 2, sugar: 6, icon: "fa-utensils" },
        { id: 390, name: "Bò xào nấm", category: "chinese", calories: 310, protein: 30, carb: 12, fat: 14, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 391, name: "Bò xào rau củ", category: "chinese", calories: 300, protein: 26, carb: 18, fat: 13, fiber: 3, sugar: 5, icon: "fa-utensils" },
        { id: 392, name: "Bò xào cay", category: "chinese", calories: 330, protein: 28, carb: 14, fat: 17, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 393, name: "Tôm xào ớt chuông", category: "chinese", calories: 280, protein: 24, carb: 12, fat: 12, fiber: 2, sugar: 4, icon: "fa-shrimp" },
        { id: 394, name: "Tôm xào nấm", category: "chinese", calories: 260, protein: 26, carb: 8, fat: 10, fiber: 2, sugar: 2, icon: "fa-shrimp" },
        { id: 395, name: "Tôm xào rau củ", category: "chinese", calories: 250, protein: 22, carb: 14, fat: 9, fiber: 3, sugar: 4, icon: "fa-shrimp" },
        { id: 396, name: "Tôm xào cay", category: "chinese", calories: 290, protein: 25, carb: 10, fat: 13, fiber: 2, sugar: 3, icon: "fa-shrimp" },
        { id: 397, name: "Mực xào ớt chuông", category: "chinese", calories: 270, protein: 22, carb: 14, fat: 11, fiber: 2, sugar: 5, icon: "fa-fish" },
        { id: 398, name: "Mực xào nấm", category: "chinese", calories: 250, protein: 24, carb: 10, fat: 9, fiber: 2, sugar: 2, icon: "fa-fish" },
        { id: 399, name: "Mực xào rau củ", category: "chinese", calories: 240, protein: 20, carb: 16, fat: 8, fiber: 3, sugar: 4, icon: "fa-fish" },
        { id: 400, name: "Mực xào cay", category: "chinese", calories: 280, protein: 23, carb: 12, fat: 12, fiber: 2, sugar: 3, icon: "fa-fish" },
        { id: 401, name: "Rau xào tỏi", category: "chinese", calories: 120, protein: 4, carb: 15, fat: 6, fiber: 4, sugar: 3, icon: "fa-leaf" },
        { id: 402, name: "Rau xào nấm", category: "chinese", calories: 100, protein: 5, carb: 12, fat: 4, fiber: 3, sugar: 2, icon: "fa-leaf" },
        { id: 403, name: "Rau xào thập cẩm", category: "chinese", calories: 110, protein: 4, carb: 14, fat: 5, fiber: 4, sugar: 4, icon: "fa-leaf" },
        { id: 404, name: "Rau xào chay", category: "chinese", calories: 90, protein: 3, carb: 16, fat: 3, fiber: 5, sugar: 5, icon: "fa-leaf" },
        { id: 405, name: "Canh tôm", category: "chinese", calories: 80, protein: 8, carb: 5, fat: 3, fiber: 1, sugar: 1, icon: "fa-bowl-hot" },
        { id: 406, name: "Canh gà", category: "chinese", calories: 70, protein: 6, carb: 4, fat: 3, fiber: 1, sugar: 1, icon: "fa-bowl-hot" },
        { id: 407, name: "Canh nấm", category: "chinese", calories: 60, protein: 4, carb: 6, fat: 2, fiber: 2, sugar: 2, icon: "fa-bowl-hot" },
        { id: 408, name: "Canh rau củ", category: "chinese", calories: 50, protein: 3, carb: 8, fat: 1, fiber: 3, sugar: 3, icon: "fa-bowl-hot" },
        { id: 409, name: "Canh chua", category: "chinese", calories: 70, protein: 5, carb: 7, fat: 2, fiber: 2, sugar: 4, icon: "fa-bowl-hot" },
        { id: 410, name: "Canh đậu phụ", category: "chinese", calories: 60, protein: 6, carb: 4, fat: 2, fiber: 1, sugar: 1, icon: "fa-bowl-hot" },
        { id: 411, name: "Lẩu Tứ Xuyên", category: "chinese", calories: 350, protein: 25, carb: 20, fat: 18, fiber: 3, sugar: 5, icon: "fa-utensils" },
        { id: 412, name: "Lẩu hải sản", category: "chinese", calories: 320, protein: 28, carb: 15, fat: 16, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 413, name: "Lẩu nấm", category: "chinese", calories: 280, protein: 15, carb: 25, fat: 12, fiber: 4, sugar: 4, icon: "fa-utensils" },
        { id: 414, name: "Lẩu chay", category: "chinese", calories: 240, protein: 12, carb: 30, fat: 8, fiber: 5, sugar: 5, icon: "fa-utensils" },
        { id: 415, name: "Lẩu gà", category: "chinese", calories: 300, protein: 22, carb: 18, fat: 16, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 416, name: "Lẩu bò", category: "chinese", calories: 320, protein: 26, carb: 16, fat: 18, fiber: 2, sugar: 2, icon: "fa-utensils" },
        { id: 417, name: "Dimsum tôm", category: "chinese", calories: 200, protein: 10, carb: 25, fat: 6, fiber: 1, sugar: 2, icon: "fa-dumpling" },
        { id: 418, name: "Dimsum thịt", category: "chinese", calories: 210, protein: 12, carb: 22, fat: 7, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 419, name: "Dimsum chay", category: "chinese", calories: 180, protein: 6, carb: 28, fat: 4, fiber: 2, sugar: 3, icon: "fa-dumpling" },
        { id: 420, name: "Dimsum hải sản", category: "chinese", calories: 220, protein: 14, carb: 20, fat: 8, fiber: 1, sugar: 1, icon: "fa-dumpling" },
        { id: 421, name: "Dimsum rau củ", category: "chinese", calories: 170, protein: 5, carb: 26, fat: 5, fiber: 3, sugar: 4, icon: "fa-dumpling" },
        { id: 422, name: "Dimsum nấm", category: "chinese", calories: 160, protein: 6, carb: 24, fat: 4, fiber: 2, sugar: 2, icon: "fa-dumpling" },
        { id: 423, name: "Dimsum đậu phụ", category: "chinese", calories: 150, protein: 8, carb: 18, fat: 5, fiber: 2, sugar: 1, icon: "fa-dumpling" },
        { id: 424, name: "Dimsum trứng", category: "chinese", calories: 190, protein: 10, carb: 20, fat: 7, fiber: 1, sugar: 1, icon: "fa-dumpling" },


        { id: 425, name: "Spaghetti Bolognese", category: "european", calories: 420, protein: 18, carb: 55, fat: 15, fiber: 3, sugar: 8, icon: "fa-pasta" },
        { id: 426, name: "Pasta Carbonara", category: "european", calories: 450, protein: 20, carb: 40, fat: 22, fiber: 2, sugar: 3, icon: "fa-pasta" },
        { id: 427, name: "Lasagna", category: "european", calories: 380, protein: 25, carb: 35, fat: 18, fiber: 3, sugar: 6, icon: "fa-utensils" },
        { id: 428, name: "Risotto", category: "european", calories: 320, protein: 12, carb: 45, fat: 10, fiber: 2, sugar: 4, icon: "fa-bowl-rice" },
        { id: 429, name: "Paella", category: "european", calories: 350, protein: 22, carb: 40, fat: 12, fiber: 3, sugar: 3, icon: "fa-utensils" },
        { id: 430, name: "Beef Stroganoff", category: "european", calories: 420, protein: 28, carb: 15, fat: 25, fiber: 2, sugar: 5, icon: "fa-utensils" },
        { id: 431, name: "Chicken Cordon Bleu", category: "european", calories: 480, protein: 35, carb: 20, fat: 28, fiber: 1, sugar: 2, icon: "fa-drumstick-bite" },
        { id: 432, name: "Beef Wellington", category: "european", calories: 520, protein: 32, carb: 25, fat: 32, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 433, name: "Coq au Vin", category: "european", calories: 380, protein: 30, carb: 12, fat: 22, fiber: 2, sugar: 4, icon: "fa-utensils" },
        { id: 434, name: "Ratatouille", category: "european", calories: 180, protein: 6, carb: 20, fat: 8, fiber: 5, sugar: 10, icon: "fa-utensils" },
        { id: 435, name: "Bouillabaisse", category: "european", calories: 280, protein: 25, carb: 15, fat: 12, fiber: 3, sugar: 4, icon: "fa-fish" },
        { id: 436, name: "Cassoulet", category: "european", calories: 450, protein: 28, carb: 35, fat: 22, fiber: 6, sugar: 5, icon: "fa-utensils" },
        { id: 437, name: "Goulash", category: "european", calories: 320, protein: 25, carb: 18, fat: 16, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 438, name: "Schnitzel", category: "european", calories: 380, protein: 26, carb: 22, fat: 20, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 439, name: "Fish and Chips", category: "european", calories: 420, protein: 22, carb: 35, fat: 20, fiber: 2, sugar: 1, icon: "fa-fish" },
        { id: 440, name: "Shepherd's Pie", category: "european", calories: 350, protein: 18, carb: 30, fat: 16, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 441, name: "Moussaka", category: "european", calories: 320, protein: 20, carb: 25, fat: 18, fiber: 4, sugar: 5, icon: "fa-utensils" },
        { id: 442, name: "Tagine", category: "european", calories: 280, protein: 22, carb: 20, fat: 14, fiber: 5, sugar: 6, icon: "fa-utensils" },
        { id: 443, name: "Fondue", category: "european", calories: 380, protein: 25, carb: 15, fat: 25, fiber: 1, sugar: 3, icon: "fa-utensils" },
        { id: 444, name: "Raclette", category: "european", calories: 420, protein: 28, carb: 12, fat: 30, fiber: 1, sugar: 2, icon: "fa-utensils" },
        { id: 445, name: "Quiche Lorraine", category: "european", calories: 320, protein: 15, carb: 20, fat: 22, fiber: 2, sugar: 3, icon: "fa-pie" },
        { id: 446, name: "Croque Monsieur", category: "european", calories: 380, protein: 20, carb: 25, fat: 22, fiber: 1, sugar: 3, icon: "fa-sandwich" },
        { id: 447, name: "Croque Madame", category: "european", calories: 420, protein: 22, carb: 25, fat: 25, fiber: 1, sugar: 3, icon: "fa-sandwich" },
        { id: 448, name: "Bangers and Mash", category: "european", calories: 450, protein: 18, carb: 35, fat: 25, fiber: 3, sugar: 4, icon: "fa-utensils" },
        { id: 449, name: "Toad in the Hole", category: "european", calories: 380, protein: 16, carb: 30, fat: 22, fiber: 2, sugar: 3, icon: "fa-utensils" },
        { id: 450, name: "Yorkshire Pudding", category: "european", calories: 220, protein: 8, carb: 25, fat: 10, fiber: 1, sugar: 2, icon: "fa-bread-slice" },
        { id: 451, name: "Black Pudding", category: "european", calories: 280, protein: 12, carb: 15, fat: 20, fiber: 1, sugar: 1, icon: "fa-utensils" },
        { id: 452, name: "Haggis", category: "european", calories: 320, protein: 18, carb: 20, fat: 20, fiber: 3, sugar: 2, icon: "fa-utensils" },
        { id: 453, name: "Scotch Egg", category: "european", calories: 280, protein: 15, carb: 12, fat: 20, fiber: 1, sugar: 1, icon: "fa-egg" },
        ];

        let currentMeal = 'breakfast';
        let selectedFoods = {
            breakfast: [],
            lunch: [],
            dinner: [],
            snack: []
        };

        function loadFoodItems(category = 'all') {
            const foodList = document.getElementById('foodList');
            let filteredFoods = foodDatabase;
            
            if (category !== 'all') {
                filteredFoods = foodDatabase.filter(food => food.category === category);
            }
            
            foodList.innerHTML = filteredFoods.map(food => `
                <div class="food-item" onclick="addFoodToMeal(${food.id})">
                    <i class="fas ${food.icon}" style="font-size: 2rem; color: var(--primary); margin-bottom: 0.5rem;"></i>
                    <div>${food.name}</div>
                    <small>${food.calories} cal/100g</small>
                </div>
            `).join('');
        }

        function addFoodToMeal(foodId) {
            const food = foodDatabase.find(f => f.id === foodId);
            const existingFood = selectedFoods[currentMeal].find(f => f.id === foodId);
            
            if (existingFood) {
                existingFood.quantity += 100;
            } else {
                selectedFoods[currentMeal].push({
                    ...food,
                    quantity: 100
                });
            }
            
            updateSelectedFoodsList();
        }

        function updateSelectedFoodsList() {
            const selectedFoodsList = document.getElementById('selectedFoodsList');
            const foods = selectedFoods[currentMeal];
            
            if (foods.length === 0) {
                selectedFoodsList.innerHTML = '<p>Chưa có thực phẩm nào được chọn</p>';
                return;
            }
            
            selectedFoodsList.innerHTML = foods.map((food, index) => `
                <div class="selected-food-item">
                    <div>
                        <strong>${food.name}</strong>
                        <br>
                        <small>${food.calories} cal/100g</small>
                    </div>
                    <div class="quantity-control">
                        <button onclick="changeQuantity(${index}, -50)">-</button>
                        <span>${food.quantity}g</span>
                        <button onclick="changeQuantity(${index}, 50)">+</button>
                        <button onclick="removeFood(${index})" style="color: var(--danger); margin-left: 10px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function changeQuantity(index, amount) {
            const newQuantity = selectedFoods[currentMeal][index].quantity + amount;
            if (newQuantity >= 0) {
                selectedFoods[currentMeal][index].quantity = newQuantity;
                updateSelectedFoodsList();
            }
        }

        function removeFood(index) {
            selectedFoods[currentMeal].splice(index, 1);
            updateSelectedFoodsList();
        }

        function clearCurrentMeal() {
            selectedFoods[currentMeal] = [];
            updateSelectedFoodsList();
        }

        function searchFood() {
            const searchTerm = document.getElementById('foodSearch').value.toLowerCase();
            const activeCategory = document.querySelector('.category-btn.active').dataset.category;
            
            let filteredFoods = foodDatabase;
            
            if (activeCategory !== 'all') {
                filteredFoods = filteredFoods.filter(food => food.category === activeCategory);
            }
            
            if (searchTerm) {
                filteredFoods = filteredFoods.filter(food => 
                    food.name.toLowerCase().includes(searchTerm)
                );
            }
            
            const foodList = document.getElementById('foodList');
            foodList.innerHTML = filteredFoods.map(food => `
                <div class="food-item" onclick="addFoodToMeal(${food.id})">
                    <i class="fas ${food.icon}" style="font-size: 2rem; color: var(--primary); margin-bottom: 0.5rem;"></i>
                    <div>${food.name}</div>
                    <small>${food.calories} cal/100g</small>
                </div>
            `).join('');
        }

        function calculateNutrition() {
            let totalCalories = 0;
            let totalProtein = 0;
            let totalCarb = 0;
            let totalFat = 0;
            let totalFiber = 0;
            let totalSugar = 0;
            
            Object.values(selectedFoods).forEach(mealFoods => {
                mealFoods.forEach(food => {
                    const multiplier = food.quantity / 100;
                    totalCalories += food.calories * multiplier;
                    totalProtein += food.protein * multiplier;
                    totalCarb += food.carb * multiplier;
                    totalFat += food.fat * multiplier;
                    totalFiber += food.fiber * multiplier;
                    totalSugar += food.sugar * multiplier;
                });
            });
            
            document.getElementById('totalCalories').textContent = Math.round(totalCalories);
            document.getElementById('totalProtein').textContent = Math.round(totalProtein) + 'g';
            document.getElementById('totalCarb').textContent = Math.round(totalCarb) + 'g';
            document.getElementById('totalFat').textContent = Math.round(totalFat) + 'g';
            document.getElementById('totalFiber').textContent = Math.round(totalFiber) + 'g';
            document.getElementById('totalSugar').textContent = Math.round(totalSugar) + 'g';
            
            document.getElementById('nutritionSummary').style.display = 'block';
            generateRecommendations(totalCalories, totalProtein, totalCarb, totalFat, totalFiber, totalSugar);
        }

        function generateRecommendations(calories, protein, carb, fat, fiber, sugar) {
            const recommendationsContent = document.getElementById('recommendationsContent');
            let recommendations = [];
            
            if (calories < 1200) {
                recommendations.push("Lượng calo hấp thụ quá thấp. Bạn nên bổ sung thêm thực phẩm giàu năng lượng.");
            } else if (calories > 2500) {
                recommendations.push("Lượng calo hấp thụ khá cao. Cân nhắc giảm khẩu phần nếu muốn giảm cân.");
            }
            
            if (protein < 50) {
                recommendations.push("Cần bổ sung thêm protein từ thịt, cá, trứng, đậu.");
            }
            
            if (fiber < 25) {
                recommendations.push("Thiếu chất xơ. Nên ăn thêm rau xanh và trái cây.");
            }
            
            if (sugar > 50) {
                recommendations.push("Lượng đường hấp thụ khá cao. Hạn chế đồ ngọt và nước có gas.");
            }
            
            if (fat > 70) {
                recommendations.push("Lượng chất béo hơi cao. Ưu tiên chất béo tốt từ cá và dầu thực vật.");
            }
            
            if (recommendations.length === 0) {
                recommendations.push("Chế độ ăn của bạn khá cân đối. Tiếp tục duy trì!");
            }
            
            recommendationsContent.innerHTML = recommendations.map(rec => `<p>• ${rec}</p>`).join('');
            document.getElementById('recommendations').style.display = 'block';
        }

        document.addEventListener('DOMContentLoaded', function() {
            loadFoodItems();
            updateSelectedFoodsList();
            
            document.querySelectorAll('.meal-tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    document.querySelectorAll('.meal-tab').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    currentMeal = this.dataset.meal;
                    document.getElementById('currentMealTitle').textContent = this.textContent;
                    updateSelectedFoodsList();
                });
            });
            
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    loadFoodItems(this.dataset.category);
                });
            });
        });