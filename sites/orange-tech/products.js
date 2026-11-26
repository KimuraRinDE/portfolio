const products = [
  {
    "id": 78,
    "name": "Apple MacBook Pro 14 Inch Space Grey",
    "brand": "Apple",
    "category": "Ноутбуки",
    "price": 180000,
    "image": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
    "description": "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display."
  },
  {
    "id": 79,
    "name": "Asus Zenbook Pro Dual Screen Laptop",
    "brand": "Asus",
    "category": "Ноутбуки",
    "price": 162000,
    "image": "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp",
    "description": "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals."
  },
  {
    "id": 80,
    "name": "Huawei Matebook X Pro",
    "brand": "Huawei",
    "category": "Ноутбуки",
    "price": 126000,
    "image": "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp",
    "description": "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go."
  },
  {
    "id": 81,
    "name": "Lenovo Yoga 920",
    "brand": "Lenovo",
    "category": "Ноутбуки",
    "price": 99000,
    "image": "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/thumbnail.webp",
    "description": "The Lenovo Yoga 920 is a 2-in-1 convertible laptop with a flexible hinge, allowing you to use it as a laptop or tablet, offering versatility and portability."
  },
  {
    "id": 82,
    "name": "New DELL XPS 13 9300 Laptop",
    "brand": "Dell",
    "category": "Ноутбуки",
    "price": 135000,
    "image": "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/thumbnail.webp",
    "description": "The New DELL XPS 13 9300 Laptop is a compact and powerful device, featuring a virtually borderless InfinityEdge display and high-end performance for various tasks."
  },
  {
    "id": 93,
    "name": "Brown Leather Belt Watch",
    "brand": "Fashion Timepieces",
    "category": "Часы",
    "price": 8100,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
    "description": "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look."
  },
  {
    "id": 94,
    "name": "Longines Master Collection",
    "brand": "Longines",
    "category": "Часы",
    "price": 135000,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp",
    "description": "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication."
  },
  {
    "id": 95,
    "name": "Rolex Cellini Date Black Dial",
    "brand": "Rolex",
    "category": "Часы",
    "price": 810000,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp",
    "description": "The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex's heritage."
  },
  {
    "id": 96,
    "name": "Rolex Cellini Moonphase",
    "brand": "Rolex",
    "category": "Часы",
    "price": 1170000,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/thumbnail.webp",
    "description": "The Rolex Cellini Moonphase is a masterpiece of horology, featuring a moon phase complication and exquisite design. It reflects Rolex's commitment to precision and elegance."
  },
  {
    "id": 97,
    "name": "Rolex Datejust",
    "brand": "Rolex",
    "category": "Часы",
    "price": 990000,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/thumbnail.webp",
    "description": "The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it's a symbol of Rolex's watchmaking excellence."
  },
  {
    "id": 98,
    "name": "Rolex Submariner Watch",
    "brand": "Rolex",
    "category": "Часы",
    "price": 1260000,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp",
    "description": "The Rolex Submariner is a legendary dive watch with a rich history. Known for its durability and water resistance, it's a symbol of adventure and exploration."
  },
  {
    "id": 99,
    "name": "Amazon Echo Plus",
    "brand": "Amazon",
    "category": "Аудио",
    "price": 9000,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
    "description": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices."
  },
  {
    "id": 100,
    "name": "Apple Airpods",
    "brand": "Apple",
    "category": "Наушники",
    "price": 11700,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp",
    "description": "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening."
  },
  {
    "id": 101,
    "name": "Apple AirPods Max Silver",
    "brand": "Apple",
    "category": "Наушники",
    "price": 49500,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
    "description": "The Apple AirPods Max in Silver are premium over-ear headphones with high-fidelity audio, adaptive EQ, and active noise cancellation. Experience immersive sound in style."
  },
  {
    "id": 102,
    "name": "Apple Airpower Wireless Charger",
    "brand": "Apple",
    "category": "Аксессуары",
    "price": 7200,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/thumbnail.webp",
    "description": "The Apple AirPower Wireless Charger provides a convenient way to charge your compatible Apple devices wirelessly. Simply place your devices on the charging mat for effortless charging."
  },
  {
    "id": 103,
    "name": "Apple HomePod Mini Cosmic Grey",
    "brand": "Apple",
    "category": "Аудио",
    "price": 9000,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp",
    "description": "The Apple HomePod Mini in Cosmic Grey is a compact smart speaker that delivers impressive audio and integrates seamlessly with the Apple ecosystem for a smart home experience."
  },
  {
    "id": 104,
    "name": "Apple iPhone Charger",
    "brand": "Apple",
    "category": "Аксессуары",
    "price": 1800,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp",
    "description": "The Apple iPhone Charger is a high-quality charger designed for fast and efficient charging of your iPhone. Ensure your device stays powered up and ready to go."
  },
  {
    "id": 105,
    "name": "Apple MagSafe Battery Pack",
    "brand": "Apple",
    "category": "Аксессуары",
    "price": 9000,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp",
    "description": "The Apple MagSafe Battery Pack is a portable and convenient way to add extra battery life to your MagSafe-compatible iPhone. Attach it magnetically for a secure connection."
  },
  {
    "id": 106,
    "name": "Apple Watch Series 4 Gold",
    "brand": "Apple",
    "category": "Часы",
    "price": 31500,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp",
    "description": "The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display."
  },
  {
    "id": 107,
    "name": "Beats Flex Wireless Earphones",
    "brand": "Beats",
    "category": "Наушники",
    "price": 4500,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp",
    "description": "The Beats Flex Wireless Earphones offer a comfortable and versatile audio experience. With magnetic earbuds and up to 12 hours of battery life, they are ideal for everyday use."
  },
  {
    "id": 121,
    "name": "iPhone 5s",
    "brand": "Apple",
    "category": "Смартфоны",
    "price": 18000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp",
    "description": "The iPhone 5s is a classic smartphone known for its compact design and advanced features during its release. While it's an older model, it still provides a reliable user experience."
  },
  {
    "id": 122,
    "name": "iPhone 6",
    "brand": "Apple",
    "category": "Смартфоны",
    "price": 27000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp",
    "description": "The iPhone 6 is a stylish and capable smartphone with a larger display and improved performance. It introduced new features and design elements, making it a popular choice in its time."
  },
  {
    "id": 123,
    "name": "iPhone 13 Pro",
    "brand": "Apple",
    "category": "Смартфоны",
    "price": 99000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp",
    "description": "The iPhone 13 Pro is a cutting-edge smartphone with a powerful camera system, high-performance chip, and stunning display. It offers advanced features for users who demand top-notch technology."
  },
  {
    "id": 124,
    "name": "iPhone X",
    "brand": "Apple",
    "category": "Смартфоны",
    "price": 81000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp",
    "description": "The iPhone X is a flagship smartphone featuring a bezel-less OLED display, facial recognition technology (Face ID), and impressive performance. It represents a milestone in iPhone design and innovation."
  },
  {
    "id": 125,
    "name": "Oppo A57",
    "brand": "Oppo",
    "category": "Смартфоны",
    "price": 22500,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/thumbnail.webp",
    "description": "The Oppo A57 is a mid-range smartphone known for its sleek design and capable features. It offers a balance of performance and affordability, making it a popular choice."
  },
  {
    "id": 126,
    "name": "Oppo F19 Pro Plus",
    "brand": "Oppo",
    "category": "Смартфоны",
    "price": 36000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp",
    "description": "The Oppo F19 Pro Plus is a feature-rich smartphone with a focus on camera capabilities. It boasts advanced photography features and a powerful performance for a premium user experience."
  },
  {
    "id": 127,
    "name": "Oppo K1",
    "brand": "Oppo",
    "category": "Смартфоны",
    "price": 27000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/thumbnail.webp",
    "description": "The Oppo K1 series offers a range of smartphones with various features and specifications. Known for their stylish design and reliable performance, the Oppo K1 series caters to diverse user preferences."
  },
  {
    "id": 128,
    "name": "Realme C35",
    "brand": "Realme",
    "category": "Смартфоны",
    "price": 13500,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-c35/thumbnail.webp",
    "description": "The Realme C35 is a budget-friendly smartphone with a focus on providing essential features for everyday use. It offers a reliable performance and user-friendly experience."
  },
  {
    "id": 129,
    "name": "Realme X",
    "brand": "Realme",
    "category": "Смартфоны",
    "price": 27000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-x/thumbnail.webp",
    "description": "The Realme X is a mid-range smartphone known for its sleek design and impressive display. It offers a good balance of performance and camera capabilities for users seeking a quality device."
  },
  {
    "id": 130,
    "name": "Realme XT",
    "brand": "Realme",
    "category": "Смартфоны",
    "price": 31500,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp",
    "description": "The Realme XT is a feature-rich smartphone with a focus on camera technology. It comes equipped with advanced camera sensors, delivering high-quality photos and videos for photography enthusiasts."
  },
  {
    "id": 131,
    "name": "Samsung Galaxy S7",
    "brand": "Samsung",
    "category": "Смартфоны",
    "price": 27000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/thumbnail.webp",
    "description": "The Samsung Galaxy S7 is a flagship smartphone known for its sleek design and advanced features. It features a high-resolution display, powerful camera, and robust performance."
  },
  {
    "id": 132,
    "name": "Samsung Galaxy S8",
    "brand": "Samsung",
    "category": "Смартфоны",
    "price": 45000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp",
    "description": "The Samsung Galaxy S8 is a premium smartphone with an Infinity Display, offering a stunning visual experience. It boasts advanced camera capabilities and cutting-edge technology."
  },
  {
    "id": 133,
    "name": "Samsung Galaxy S10",
    "brand": "Samsung",
    "category": "Смартфоны",
    "price": 63000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp",
    "description": "The Samsung Galaxy S10 is a flagship device featuring a dynamic AMOLED display, versatile camera system, and powerful performance. It represents innovation and excellence in smartphone technology."
  },
  {
    "id": 134,
    "name": "Vivo S1",
    "brand": "Vivo",
    "category": "Смартфоны",
    "price": 22500,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/thumbnail.webp",
    "description": "The Vivo S1 is a stylish and mid-range smartphone offering a blend of design and performance. It features a vibrant display, capable camera system, and reliable functionality."
  },
  {
    "id": 135,
    "name": "Vivo V9",
    "brand": "Vivo",
    "category": "Смартфоны",
    "price": 27000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/thumbnail.webp",
    "description": "The Vivo V9 is a smartphone known for its sleek design and emphasis on capturing high-quality selfies. It features a notch display, dual-camera setup, and a modern design."
  },
  {
    "id": 136,
    "name": "Vivo X21",
    "brand": "Vivo",
    "category": "Смартфоны",
    "price": 45000,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp",
    "description": "The Vivo X21 is a premium smartphone with a focus on cutting-edge technology. It features an in-display fingerprint sensor, a high-resolution display, and advanced camera capabilities."
  },
  {
    "id": 159,
    "name": "iPad Mini 2021 Starlight",
    "brand": "Apple",
    "category": "Планшеты",
    "price": 45000,
    "image": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp",
    "description": "The iPad Mini 2021 in Starlight is a compact and powerful tablet from Apple. Featuring a stunning Retina display, powerful A-series chip, and a sleek design, it offers a premium tablet experience."
  },
  {
    "id": 160,
    "name": "Samsung Galaxy Tab S8 Plus Grey",
    "brand": "Samsung",
    "category": "Планшеты",
    "price": 54000,
    "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp",
    "description": "The Samsung Galaxy Tab S8 Plus in Grey is a high-performance Android tablet by Samsung. With a large AMOLED display, powerful processor, and S Pen support, it's ideal for productivity and entertainment."
  },
  {
    "id": 161,
    "name": "Samsung Galaxy Tab White",
    "brand": "Samsung",
    "category": "Планшеты",
    "price": 31500,
    "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/thumbnail.webp",
    "description": "The Samsung Galaxy Tab in White is a sleek and versatile Android tablet. With a vibrant display, long-lasting battery, and a range of features, it offers a great user experience for various tasks."
  }
];
