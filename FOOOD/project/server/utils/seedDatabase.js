import Category from '../models/Category.js';
import MenuItem from '../models/MenuItem.js';

export const seedDatabase = async () => {
  try {
    const existingCategories = await Category.countDocuments();
    if (existingCategories > 0) {
      console.log('Database already seeded');
      return;
    }

    const categories = await Category.create([
      { name: 'Breakfast', displayOrder: 1 },
      { name: 'Main Course', displayOrder: 2 },
      { name: 'Snacks', displayOrder: 3 },
      { name: 'Beverages', displayOrder: 4 },
      { name: 'South Indian', displayOrder: 5 },
      { name: 'North Indian', displayOrder: 6 },
      { name: 'Chinese', displayOrder: 7 },
      { name: 'Desserts', displayOrder: 8 },
    ]);

    const categoryMap = {};
    categories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });

    const menuItems = [
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Masala Dosa',
        description: 'Crispy rice crepe filled with spiced potato filling, served with sambar and chutney',
        price: 45,
        imageUrl: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg',
      },
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Idli Sambar',
        description: 'Soft steamed rice cakes served with flavorful sambar and coconut chutney',
        price: 30,
        imageUrl: 'https://images.pexels.com/photos/5560764/pexels-photo-5560764.jpeg',
      },
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Poha',
        description: 'Flattened rice cooked with onions, peanuts, and aromatic spices',
        price: 25,
        imageUrl: 'https://images.pexels.com/photos/6210748/pexels-photo-6210748.jpeg',
      },
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Upma',
        description: 'Savory semolina dish cooked with vegetables and spices',
        price: 25,
        imageUrl: 'https://images.pexels.com/photos/7362642/pexels-photo-7362642.jpeg',
      },
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Vada Sambar',
        description: 'Crispy lentil donuts served with hot sambar and chutney',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/14477870/pexels-photo-14477870.jpeg',
      },
      {
        categoryId: categoryMap['Breakfast'],
        name: 'Aloo Paratha',
        description: 'Whole wheat flatbread stuffed with spiced potato filling, served with curd',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/6659698/pexels-photo-6659698.jpeg',
      },

      {
        categoryId: categoryMap['Main Course'],
        name: 'Veg Biryani',
        description: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices',
        price: 80,
        imageUrl: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
      },
      {
        categoryId: categoryMap['Main Course'],
        name: 'Dal Tadka Rice',
        description: 'Yellow lentil curry tempered with spices, served with steamed rice',
        price: 70,
        imageUrl: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg',
      },
      {
        categoryId: categoryMap['Main Course'],
        name: 'Chole Rice',
        description: 'Spicy chickpea curry served with fluffy basmati rice',
        price: 75,
        imageUrl: 'https://images.pexels.com/photos/6210959/pexels-photo-6210959.jpeg',
      },
      {
        categoryId: categoryMap['Main Course'],
        name: 'Rajma Rice',
        description: 'Red kidney beans curry cooked in rich tomato gravy with rice',
        price: 75,
        imageUrl: 'https://images.pexels.com/photos/6210870/pexels-photo-6210870.jpeg',
      },
      {
        categoryId: categoryMap['Main Course'],
        name: 'Veg Pulao',
        description: 'Mildly spiced rice dish cooked with fresh vegetables',
        price: 65,
        imageUrl: 'https://images.pexels.com/photos/8753591/pexels-photo-8753591.jpeg',
      },
      {
        categoryId: categoryMap['Main Course'],
        name: 'Paneer Butter Masala Rice',
        description: 'Creamy tomato-based paneer curry served with rice',
        price: 95,
        imageUrl: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg',
      },

      {
        categoryId: categoryMap['Snacks'],
        name: 'Samosa',
        description: 'Crispy pastry filled with spiced potatoes and peas, perfect tea-time snack',
        price: 15,
        imageUrl: 'https://images.pexels.com/photos/6491716/pexels-photo-6491716.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Veg Puff',
        description: 'Flaky pastry filled with spiced mixed vegetables',
        price: 20,
        imageUrl: 'https://images.pexels.com/photos/6210945/pexels-photo-6210945.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Bread Pakora',
        description: 'Bread slices dipped in spicy gram flour batter and deep fried',
        price: 25,
        imageUrl: 'https://images.pexels.com/photos/8878643/pexels-photo-8878643.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Paneer Pakora',
        description: 'Cottage cheese cubes coated in spiced batter and fried until golden',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/14940604/pexels-photo-14940604.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Veg Sandwich',
        description: 'Grilled sandwich with fresh vegetables, cheese, and chutneys',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Pav Bhaji',
        description: 'Spicy mashed vegetable curry served with buttered bread rolls',
        price: 50,
        imageUrl: 'https://images.pexels.com/photos/8878696/pexels-photo-8878696.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Aloo Tikki',
        description: 'Crispy potato patties served with tangy chutneys',
        price: 30,
        imageUrl: 'https://images.pexels.com/photos/9609843/pexels-photo-9609843.jpeg',
      },
      {
        categoryId: categoryMap['Snacks'],
        name: 'Spring Roll',
        description: 'Crispy rolls filled with fresh vegetables and served with sauce',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/2365945/pexels-photo-2365945.jpeg',
      },

      {
        categoryId: categoryMap['Beverages'],
        name: 'Masala Chai',
        description: 'Traditional Indian tea brewed with aromatic spices and milk',
        price: 15,
        imageUrl: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Coffee',
        description: 'Hot freshly brewed filter coffee',
        price: 20,
        imageUrl: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Cold Coffee',
        description: 'Chilled coffee blended with milk and ice cream',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Mango Juice',
        description: 'Fresh and refreshing mango juice',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Lime Soda',
        description: 'Refreshing lemon soda with a hint of salt and spices',
        price: 25,
        imageUrl: 'https://images.pexels.com/photos/1556663/pexels-photo-1556663.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Lassi',
        description: 'Traditional yogurt-based drink, sweet and creamy',
        price: 30,
        imageUrl: 'https://images.pexels.com/photos/1282278/pexels-photo-1282278.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Buttermilk',
        description: 'Spiced yogurt drink, perfect for digestion',
        price: 20,
        imageUrl: 'https://images.pexels.com/photos/6107773/pexels-photo-6107773.jpeg',
      },
      {
        categoryId: categoryMap['Beverages'],
        name: 'Pepsi',
        description: 'Chilled soft drink',
        price: 20,
        imageUrl: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg',
      },

      {
        categoryId: categoryMap['South Indian'],
        name: 'Plain Dosa',
        description: 'Classic crispy rice crepe served with sambar and chutney',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/5560761/pexels-photo-5560761.jpeg',
      },
      {
        categoryId: categoryMap['South Indian'],
        name: 'Rava Dosa',
        description: 'Crispy semolina crepe with a unique texture',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/14696759/pexels-photo-14696759.jpeg',
      },
      {
        categoryId: categoryMap['South Indian'],
        name: 'Uttapam',
        description: 'Thick rice pancake topped with onions, tomatoes, and chilies',
        price: 45,
        imageUrl: 'https://images.pexels.com/photos/10710861/pexels-photo-10710861.jpeg',
      },
      {
        categoryId: categoryMap['South Indian'],
        name: 'Medu Vada',
        description: 'Crispy lentil donuts, perfectly spiced and fried',
        price: 30,
        imageUrl: 'https://images.pexels.com/photos/14477869/pexels-photo-14477869.jpeg',
      },
      {
        categoryId: categoryMap['South Indian'],
        name: 'Pesarattu',
        description: 'Green gram dosa, healthy and protein-rich',
        price: 45,
        imageUrl: 'https://images.pexels.com/photos/12737659/pexels-photo-12737659.jpeg',
      },
      {
        categoryId: categoryMap['South Indian'],
        name: 'Pongal',
        description: 'Savory rice and lentil dish tempered with pepper and ghee',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/14278769/pexels-photo-14278769.jpeg',
      },

      {
        categoryId: categoryMap['North Indian'],
        name: 'Paneer Tikka',
        description: 'Grilled cottage cheese marinated in spices and yogurt',
        price: 90,
        imageUrl: 'https://images.pexels.com/photos/14062777/pexels-photo-14062777.jpeg',
      },
      {
        categoryId: categoryMap['North Indian'],
        name: 'Chole Bhature',
        description: 'Spicy chickpea curry served with fluffy deep-fried bread',
        price: 70,
        imageUrl: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg',
      },
      {
        categoryId: categoryMap['North Indian'],
        name: 'Butter Naan',
        description: 'Soft leavened bread brushed with butter',
        price: 20,
        imageUrl: 'https://images.pexels.com/photos/6126218/pexels-photo-6126218.jpeg',
      },
      {
        categoryId: categoryMap['North Indian'],
        name: 'Garlic Naan',
        description: 'Naan bread topped with garlic and cilantro',
        price: 25,
        imageUrl: 'https://images.pexels.com/photos/8601366/pexels-photo-8601366.jpeg',
      },
      {
        categoryId: categoryMap['North Indian'],
        name: 'Palak Paneer',
        description: 'Cottage cheese cubes in creamy spinach gravy',
        price: 85,
        imageUrl: 'https://images.pexels.com/photos/6157094/pexels-photo-6157094.jpeg',
      },
      {
        categoryId: categoryMap['North Indian'],
        name: 'Dal Makhani',
        description: 'Creamy black lentils slow-cooked with butter and cream',
        price: 80,
        imageUrl: 'https://images.pexels.com/photos/15881879/pexels-photo-15881879.jpeg',
      },

      {
        categoryId: categoryMap['Chinese'],
        name: 'Veg Fried Rice',
        description: 'Stir-fried rice with vegetables and soy sauce',
        price: 70,
        imageUrl: 'https://images.pexels.com/photos/769969/pexels-photo-769969.jpeg',
      },
      {
        categoryId: categoryMap['Chinese'],
        name: 'Schezwan Fried Rice',
        description: 'Spicy fried rice with Schezwan sauce and vegetables',
        price: 80,
        imageUrl: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg',
      },
      {
        categoryId: categoryMap['Chinese'],
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables in Indo-Chinese style',
        price: 75,
        imageUrl: 'https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg',
      },
      {
        categoryId: categoryMap['Chinese'],
        name: 'Manchurian Dry',
        description: 'Crispy vegetable balls tossed in spicy sauce',
        price: 85,
        imageUrl: 'https://images.pexels.com/photos/6210958/pexels-photo-6210958.jpeg',
      },
      {
        categoryId: categoryMap['Chinese'],
        name: 'Chilli Paneer',
        description: 'Cottage cheese cubes in spicy chilli sauce with peppers',
        price: 95,
        imageUrl: 'https://images.pexels.com/photos/10660987/pexels-photo-10660987.jpeg',
      },
      {
        categoryId: categoryMap['Chinese'],
        name: 'Veg Manchurian Gravy',
        description: 'Vegetable balls in flavorful gravy, perfect with rice or noodles',
        price: 90,
        imageUrl: 'https://images.pexels.com/photos/3907629/pexels-photo-3907629.jpeg',
      },

      {
        categoryId: categoryMap['Desserts'],
        name: 'Gulab Jamun',
        description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
        price: 30,
        imageUrl: 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg',
      },
      {
        categoryId: categoryMap['Desserts'],
        name: 'Rasgulla',
        description: 'Soft cottage cheese balls soaked in light sugar syrup',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/13163534/pexels-photo-13163534.jpeg',
      },
      {
        categoryId: categoryMap['Desserts'],
        name: 'Ice Cream',
        description: 'Choice of vanilla, chocolate, or strawberry flavors',
        price: 40,
        imageUrl: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg',
      },
      {
        categoryId: categoryMap['Desserts'],
        name: 'Kheer',
        description: 'Traditional rice pudding cooked with milk, sugar, and cardamom',
        price: 35,
        imageUrl: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg',
      },
      {
        categoryId: categoryMap['Desserts'],
        name: 'Gajar Halwa',
        description: 'Sweet carrot pudding garnished with nuts',
        price: 45,
        imageUrl: 'https://images.pexels.com/photos/6659698/pexels-photo-6659698.jpeg',
      },
      {
        categoryId: categoryMap['Desserts'],
        name: 'Brownie',
        description: 'Rich chocolate brownie, warm and fudgy',
        price: 50,
        imageUrl: 'https://images.pexels.com/photos/1653772/pexels-photo-1653772.jpeg',
      },
    ];

    await MenuItem.create(menuItems);
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};
