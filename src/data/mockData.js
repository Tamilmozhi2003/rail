export const categories = [
  { id: "all", name: "All" },
  { id: "north-indian", name: "North Indian" },
  { id: "south-indian", name: "South Indian" },
  { id: "fast-food", name: "Fast Food" },
  { id: "desserts", name: "Desserts" },
  { id: "beverages", name: "Beverages" }
];

export const restaurants = [
  {
    id: "r1",
    name: "Haldiram's",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    deliveryTime: "30-40 min",
    cuisines: ["North Indian", "Sweets", "Snacks"],
    offer: "20% OFF up to ₹50",
    location: "New Delhi Railway Station",
    categories: ["north-indian", "desserts"],
    menu: ["f1", "f2", "f6"]
  },
  {
    id: "r2",
    name: "Bikanervala",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=600&auto=format&fit=crop",
    rating: 4.6,
    deliveryTime: "25-35 min",
    cuisines: ["Thali", "Desserts", "Beverages"],
    offer: "Free Delivery",
    location: "Jaipur Junction",
    categories: ["north-indian", "desserts", "beverages"],
    menu: ["f1", "f5", "f7"]
  },
  {
    id: "r3",
    name: "Domino's Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop",
    rating: 4.5,
    deliveryTime: "20-30 min",
    cuisines: ["Pizzas", "Italian", "Fast Food"],
    offer: "Flat ₹100 OFF",
    location: "Mumbai Central",
    categories: ["fast-food"],
    menu: ["f8", "f9"]
  },
  {
    id: "r4",
    name: "Saravana Bhavan",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    deliveryTime: "15-25 min",
    cuisines: ["South Indian", "Beverages"],
    offer: "10% OFF",
    location: "Chennai Central",
    categories: ["south-indian", "beverages"],
    menu: ["f3", "f4"]
  }
];

export const foodItems = [
  {
    id: "f1",
    restaurantId: "r1",
    name: "Special Deluxe Thali",
    description: "Paneer Butter Masala, Dal Makhani, Mix Veg, 2 Butter Naan, Jeera Rice, Raita, Sweet, Salad",
    price: 299,
    rating: 4.8,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=500&auto=format&fit=crop",
    category: "north-indian"
  },
  {
    id: "f2",
    restaurantId: "r1",
    name: "Paneer Tikka Masala",
    description: "Rich and creamy paneer cooked in a spicy tomato gravy with bell peppers.",
    price: 249,
    rating: 4.6,
    isVeg: true,
    image: "https://cookaifood.com/media/cache/thumb_600/bundles/project/images/recipes/3524_1_1715939122.png",
    category: "north-indian"
  },
  {
    id: "f3",
    restaurantId: "r4",
    name: "Masala Dosa",
    description: "Crispy crepe made from rice and lentils, filled with a spiced potato mash. Served with sambar and chutney.",
    price: 149,
    rating: 4.9,
    isVeg: true,
    image: "https://i.pinimg.com/736x/2a/c1/51/2ac15169850a766390adcba3a6d28eef.jpg",
    category: "south-indian"
  },
  {
    id: "f4",
    restaurantId: "r4",
    name: "Idli Vada Combo",
    description: "2 soft idlis and 1 crispy medu vada served with piping hot sambar and coconut chutney.",
    price: 120,
    rating: 4.7,
    isVeg: true,
    image: "https://english.cdn.zeenews.com/sites/default/files/2025/06/12/1769727-msa-3.png?im=FitAndFill=(800,600)",
    category: "south-indian"
  },
  {
    id: "f5",
    restaurantId: "r4",
    name: "Chicken Biryani",
    description: "Authentic dum biryani cooked with aromatic spices and tender chicken pieces.",
    price: 320,
    rating: 4.5,
    isVeg: false,
    image: "https://wallpaperaccess.com/full/16351954.jpg",
    category: "north-indian"
  },
  {
    id: "f6",
    restaurantId: "r1",
    name: "Gulab Jamun (2 pcs)",
    description: "Soft, melt-in-your-mouth milk solids soaked in rose-flavored sugar syrup.",
    price: 80,
    rating: 4.9,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500&auto=format&fit=crop",
    category: "desserts"
  },
  {
    id: "f7",
    restaurantId: "r2",
    name: "Cold Coffee",
    description: "Refreshing thick cold coffee blended with ice cream.",
    price: 150,
    rating: 4.4,
    isVeg: true,
    image: "https://png.pngtree.com/background/20230613/original/pngtree-coffee-drinks-with-melted-chocolate-shake-picture-image_3383611.jpg",
    category: "beverages"
  },
  {
    id: "f8",
    restaurantId: "r3",
    name: "BBQ Chicken Pizza",
    description: "Chicken pizza with smoky barbecue sauce.",
    price: 499,
    rating: 4.3,
    isVeg: true,
    image: "https://images.openai.com/static-rsc-4/JpX9c4U80uID1y4Piyd6yFVyq-jYTZieS3Yw_sLgKKv22IxGsGmBJRbVgUxzPzcKXFLk_PD18RHUHYNxouUw3NMkMADQHBGjZt-Oq9n-Nio2jjpjpA1NAf1djmkzVlb2JZ2nTlSZ0CaOlazXMqVMsbpqivZjRBPo0CpagI5S5c0?purpose=inline",
    category: "fast-food"
  },
  {
    id: "f9",
    restaurantId: "r3",
    name: "Chicken Pepperoni",
    description: "Classic pizza topped with spicy chicken pepperoni and extra cheese.",
    price: 450,
    rating: 4.6,
    isVeg: false,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=500&auto=format&fit=crop",
    category: "fast-food"
  },
  {
    id: "f10",
    restaurantId: "r2",
    name: "Caramel Macchiato",
    description: "Espresso with caramel and steamed milk.",
    price: 220,
    rating: 4.4,
    isVeg: true,
    image:"https://purelyfresh.com.sg/wp-content/uploads/2025/04/vegan-caramel-macchiato-recipe-1744524824.jpg",
    category: "beverages"
  },
  {
    id: "f11",
    restaurantId: "r2",
    name: "Café Bombón",
    description: "Espresso with condensed milk.",
    price: 120,
    rating: 4.4,
    isVeg: true,
    image:"https://tse4.mm.bing.net/th/id/OIP.vrSI3gznZPb-vPOnXIJmiQHaD4?pid=Api&P=0&h=180",
    category: "Desserts"
  },
   {
    id: "f12",
    restaurantId: "r3",
    name: "Pepperoni Pizza",
    description: "Loaded with cheese and spicy pepperoni slices.",
    price: 150,
    rating: 4.4,
    isVeg: true,
    image:"https://images.openai.com/static-rsc-4/Ft702Zyhj-ObwRihdDnf-v9InHkh8QEPdlsgJigDoMTzgV4uCKfLQo56fQF-KxfA3sEoQwCEh6dvEYbkTy6umtPOJ2XjPTJFKrzTW1LAilekjoJsNe5Zxxvm_L7MMsf6nA0_VL7gZiA0vGPMXdk_XZkoMRoS8Tc6lamp_kxQTdw?purpose=inline",
    category: "fast food"
  },
   {
    id: "f13",
    restaurantId: "r3",
    name: "Farmhouse Pizza",
    description: "Veggie pizza with onion, capsicum, tomato, and mushrooms..",
    price: 190,
    rating: 4.4,
    isVeg: true,
    image:"https://images.openai.com/static-rsc-4/UTSZoz0bpvR4kRBCorxySKrlJFEljrgK3oNEJ_IoFNmoIk0ILHdBYGF57R2r4dz3zjKNNT4yH9qgOYbnxqF0RFfLEonU-HO58DIMl8p6D-qU2rdI1akSm5rkIkzRKju4o-7-aVGsRvO9YNPP_1cgXjEdi8TKBlx9GrMhZTMDbH0?purpose=inline",
    category: "Fast food"
  },
];
