const fmtKES = new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 });
const PRODUCTS = [
  {
    "id": "rt-500",
    "name": "Roto Tank 500 Litres",
    "price": 10500,
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/roto-tanks.png",
    "desc": "Compact water tank ideal for homes and small businesses. Food-grade, UV-stabilized, tough rotomoulded body."
  },
  {
    "id": "rt-1000",
    "name": "Roto Tank 1000 Litres",
    "price": 16500,
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/roto-tanks.png",
    "desc": "Everyday storage tank with strong ribs and durable lid. Suitable for indoor/outdoor installation."
  },
  {
    "id": "rt-2000",
    "name": "Roto Tank 2000 Litres",
    "price": 29500,
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/roto-tanks.png",
    "desc": "Family-size tank for reliable water reserves. Works well with pumps and gravity feed."
  },
  {
    "id": "rt-3000h",
    "name": "Horizontal Septic Tank 3000 Litres",
    "price": 78000,
    "category": "Septic & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Horizontal-Tank-3000-litres-1.jpg",
    "desc": "Space-saving horizontal septic tank. Heavy-duty structure designed for long service life."
  },
  {
    "id": "rt-5000",
    "name": "Roto Tank 5000 Litres",
    "price": 69500,
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/roto-tanks.png",
    "desc": "Large-capacity tank for estates, schools, and projects. Built for strength and stability."
  },
  {
    "id": "rdr-90",
    "name": "Drum 90 Litres",
    "price": 3615,
    "category": "Drums",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/roto-tanks.png",
    "desc": "Multipurpose drum for storage and handling. Durable design for everyday use."
  },
  {
    "id": "rt-60l-tap",
    "name": "60 Litre Cylindrical Tank with TAP",
    "price": 4620,
    "priceText": "KShs 4,620.00 – KShs 4,851.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/60-Litre-Cylindrical-Tank-with-TAP.png",
    "desc": "Perfect for small-scale water storage and domestic use. Built-in tap for convenient dispensing. Tough plastic that resists cracking and fading.",
    "inStock": true
  },
  {
    "id": "rt-underground-tank",
    "name": "Underground Water Tanks",
    "price": 22215,
    "priceText": "KShs 22,215.00 – KShs 146,758.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/UNDERGROUND-TANK.png",
    "desc": "Out of Sight. Always Reliable. Ideal for rainwater harvesting and space-restricted areas. Tough, leak-proof, and designed to handle soil pressure.",
    "inStock": true
  },
  {
    "id": "rt-vertical-septic",
    "name": "Vertical Septic Tank",
    "price": 56940,
    "priceText": "KShs 56,940.00 – KShs 176,558.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/04/vertical-septic-tank.png",
    "desc": "Vertical septic tank built for long-lasting sanitation performance. Available in multiple sizes: 1700L, 2700L, 3700L, 4500L, 6000L.",
    "inStock": true
  },
  {
    "id": "rt-sanitary-bin-rstb01",
    "name": "Hand Operated Sanitary Bin RSTB01",
    "price": 3575,
    "priceText": "KShs 3,575.00",
    "category": "Sanitation Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-1-90.jpg",
    "desc": "Hygienic hand-operated sanitary bin for washrooms and offices. Odor control, easy to clean, compact and durable. Dimensions: 29×18×54 cm. Weight: 4 kg.",
    "inStock": true
  },
  {
    "id": "rt-ball_shape_hand_wash_60_liters",
    "name": "Ball shape Hand wash 60 Liters",
    "price": 5060,
    "priceText": "KShs 5,060.00 – KShs 5,313.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-2.jpg",
    "desc": "A convenient, self-contained handwashing station with a 60-litre ball-shaped tank. Includes an integrated tap and basin setup, ideal for schools, outdoor events, and community spaces. Built from strong, UV-resistant plastic for durability and hygiene. A convenient, self-contained handwashing station with a 60-litre ball-shaped tank. Includes an integrated tap and basin setup, ideal for schools, outdoor events, and community spaces. Built from strong, UV-resistant plastic for durability and hygiene.",
    "inStock": true
  },
  {
    "id": "rt-dustbin_standard_jdb070",
    "name": "Dustbin Standard JDB070",
    "price": 4030,
    "priceText": "KShs 4,030.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-2-75.jpg",
    "desc": "Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control. Standard Dimensions (cm): 35 (L) X 60 (H) Weight: 36",
    "inStock": true
  },
  {
    "id": "rt-dustbin_3_in_1_rdb3n1",
    "name": "Dustbin 3-in-1 RDB3N1",
    "price": 27500,
    "priceText": "KShs 27,500.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Dustbin-3-in-1-RDB3N1.png",
    "desc": "Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control.",
    "inStock": true
  },
  {
    "id": "rt-wheelbin_240_litre_pedal_type_rpb02",
    "name": "WheelBin 240 Litre Pedal TYPE RPB02",
    "price": 13805,
    "priceText": "KShs 13,805.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-2-92.jpg",
    "desc": "Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control. WheelBin 240 Litre Pedal TYPE RPB02 Capacity: 240lts Dimensions (cm): 60 (L) X 60 (B) X 90 (H) ✔ In Stock",
    "inStock": true
  },
  {
    "id": "rt-wheelbin_120_litre_pedal_type_rpb01",
    "name": "WheelBin 120 Litre Pedal TYPE RPB01",
    "price": 11550,
    "priceText": "KShs 11,550.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-1-108.jpg",
    "desc": "Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control. WheelBin 120 Litre Pedal TYPE RPB01 Capacity: 120lts Dimensions (cm): 38 (L) X 38 (B) X 90 (H) ✔ In Stock",
    "inStock": true
  },
  {
    "id": "rt-mega_bin_non_pedal_1100_litres_rwb1100",
    "name": "Mega Bin Non Pedal 1100 Litres RWB1100",
    "price": 44000,
    "priceText": "KShs 44,000.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Wheel-bin-Non-Pedal-1100-Litres-RWB1100.png",
    "desc": "Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control. : Smart Waste Management Made Easy. From homes to public spaces, Roto Waste Bins are your go-to solution for clean, organized environments. Available in various sizes and designs—including wheelie bins and pedal bins—each is crafted for durability, weather resistance, and ease of handling. Keep spaces clean and waste under control. Capacity: 1100lits mega bin Dimensions (cm): 112 (L) X 84 (B) X 86 (H) ✔ In Stock Capacity: 1100lits mega bin Dimensions (cm): 112 (L) X 84 (B) X 86 (H)",
    "inStock": true
  },
  {
    "id": "rt-toilet_hut_rth02",
    "name": "Toilet Hut RTH02",
    "price": 69300,
    "priceText": "KShs 69,300.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-1-31.jpg",
    "desc": "Portable Hygiene, Anywhere You Need It. Designed for events, construction sites, and remote areas, Roto Toilet Huts deliver convenience and cleanliness in one strong, easy-to-move unit. Built with durable plastic and proper ventilation, they offer a hygienic solution where permanent toilets aren’t available. Quick to deploy, easy to clean. : Portable Hygiene, Anywhere You Need It. Designed for events, construction sites, and remote areas, Roto Toilet Huts deliver convenience and cleanliness in one strong, easy-to-move unit. Built with durable plastic and proper ventilation, they offer a hygienic solution where permanent toilets aren’t available. Quick to deploy, easy to clean. With Indian type slab Dimensions (cm): 106 (L) X 99 (B) X 215 (H) Weight: 77kg ✔ In Stock With Indian type slab Dimensions (cm): 106 (L) X 99 (B) X 215 (H) Weight: 77kg",
    "inStock": true
  },
  {
    "id": "rt-silo_tank_sl01",
    "name": "Silo Tank SL01",
    "price": 14300,
    "priceText": "KShs 14,300.00 – KShs 15,015.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Silo-Tank-SL01-1.jpg",
    "desc": "High-Capacity Storage for Industrial Use Roto Silo Tanks are built for bulk storage of liquids like water, molasses, or chemicals. Their tall, narrow design saves ground space while offering maximum volume—ideal for farms, factories, and processing plants 565lits silo tank Dimensions (cm): 89 (L) X 91 (H) Weight: 16kg ✔ In Stock High-Capacity Storage for Industrial Use Roto Silo Tanks are built for bulk storage of liquids like water, molasses, or chemicals. Their tall, narrow design saves ground space while offering maximum volume—ideal for farms, factories, and processing plants 565lits silo tank Dimensions (cm): 89 (L) X 91 (H) Weight: 16kg",
    "inStock": true
  },
  {
    "id": "rt-hopper_tank_1500_lit_jht01",
    "name": "Hopper Tank 1500 LIT JHT01",
    "price": 23100,
    "priceText": "KShs 23,100.00 – KShs 24,255.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2024/03/hopper-tanks2.png",
    "desc": "Easy Flow. Zero Waste. Roto Hopper Tanks are designed for efficient discharge of liquids or solids—ideal for molasses, grains, and industrial materials. The sloped bottom ensures smooth flow and complete drainage, saving time and reducing waste. Easy Flow. Zero Waste. Roto Hopper Tanks are designed for efficient discharge of liquids or solids—ideal for molasses, grains, and industrial materials. The sloped bottom ensures smooth flow and complete drainage, saving time and reducing waste. Capacity: 1500 LIT Dimensions (cm): 106 (L) X 170 (H) ✔ In Stock Capacity: 1500 LIT Dimensions (cm): 106 (L) X 170 (H)",
    "inStock": true
  },
  {
    "id": "rt-trailer_tank_rtt01",
    "name": "Trailer Tank RTT01",
    "price": 3850,
    "priceText": "KShs 3,850.00 – KShs 4,042.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-3-20.jpg",
    "desc": "Water on the Move. Anywhere You Go. Roto Trailer Tanks are tough, lightweight, and built for mobility. Designed to fit securely on trailers, they offer safe, efficient water delivery wherever it’s needed. Water on the Move. Anywhere You Go. Description: Roto Trailer Tanks are tough, lightweight, and built for mobility. Designed to fit securely on trailers, they offer safe, efficient water delivery wherever it’s needed. bhachu Weight: 4kg ✔ In Stock Share: bhachu Weight: 4kg",
    "inStock": true
  },
  {
    "id": "rt-drum_100_litres_dr100",
    "name": "Drum 100 Litres DR100",
    "price": 4150,
    "priceText": "KShs 4,150.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Drum-100-Litres-DR100.png-2.png",
    "desc": "Secure Storage for Every Industry. Whether for food, chemicals, or industrial use, Roto Storage Drums offer airtight, leak-proof storage in a range of capacities. Resistant to corrosion and built for rough handling, they’re the reliable choice for warehouses, factories, and transport logistics. Secure Storage for Every Industry. Whether for food, chemicals, or industrial use, Roto Storage Drums offer airtight, leak-proof storage in a range of capacities. Resistant to corrosion and built for rough handling, they’re the reliable choice for warehouses, factories, and transport logistics. Dimensions (cm): 81 (L) X 45 (H) Weight: 5.5kg ✔ In Stock Dimensions (cm): 81 (L) X 45 (H) Weight: 5.5kg",
    "inStock": true
  },
  {
    "id": "rt-hopper_tank_4000_lit_jht03",
    "name": "Hopper Tank 4000 LIT JHT03",
    "price": 71500,
    "priceText": "KShs 71,500.00 – KShs 75,075.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2024/03/hopper-tanks2.png",
    "desc": "Easy Flow. Zero Waste. Roto Hopper Tanks are designed for efficient discharge of liquids or solids—ideal for molasses, grains, and industrial materials. The sloped bottom ensures smooth flow and complete drainage, saving time and reducing waste. : Easy Flow. Zero Waste. Roto Hopper Tanks are designed for efficient discharge of liquids or solids—ideal for molasses, grains, and industrial materials. The sloped bottom ensures smooth flow and complete drainage, saving time and reducing waste. Capacity: 4000 LIT Dimensions (cm): 175 (L) X 215 (H) ✔ In Stock Capacity: 4000 LIT Dimensions (cm): 175 (L) X 215 (H)",
    "inStock": true
  },
  {
    "id": "rt-drum_150_litres_rdr150",
    "name": "Drum 150 Litres RDR150",
    "price": 5415,
    "priceText": "KShs 5,415.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Drum-150-Litres-RDR150.png",
    "desc": "Secure Storage for Every Industry. Whether for food, chemicals, or industrial use, Roto Storage Drums offer airtight, leak-proof storage in a range of capacities. Resistant to corrosion and built for rough handling, they’re the reliable choice for warehouses, factories, and transport logistics. Secure Storage for Every Industry. Whether for food, chemicals, or industrial use, Roto Storage Drums offer airtight, leak-proof storage in a range of capacities. Resistant to corrosion and built for rough handling, they’re the reliable choice for warehouses, factories, and transport logistics. 150lts Dimensions (cm): 52 (L) X 68 (H) Weight: 6kg ✔ In Stock 150lts Dimensions (cm): 52 (L) X 68 (H) Weight: 6kg",
    "inStock": true
  },
  {
    "id": "rt-non_pedal_type_handwash_100_litres_one_station",
    "name": "Non Pedal type Handwash 100 Litres One station",
    "price": 11550,
    "priceText": "KShs 11,550.00",
    "category": "Waste & Sanitation",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Non-Pedal-type-Handwash-100-Litres-One-station.jpg",
    "desc": "A user-friendly 100-litre handwashing station designed for hygiene and convenience. Operated manually using a tap, this unit is ideal for schools, offices, and outdoor events. Made from strong, UV-resistant plastic with a stable base for long-lasting performance. A user-friendly 100-litre handwashing station designed for hygiene and convenience. Operated manually using a tap, this unit is ideal for schools, offices, and outdoor events. Made from strong, UV-resistant plastic with a stable base for long-lasting performance. Non Pedal type Handwash 100 Litres One station Capacity: 100 Litres ✔ In Stock Capacity: 100 Litres",
    "inStock": true
  },
  {
    "id": "rt-kshs_10_780_00",
    "name": "KShs 10,780.00",
    "price": 0,
    "priceText": "",
    "category": "Material Handling",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2025/12/BASIN-RBS500-scaled.jpg",
    "desc": "Capacity: 500lts Dimensions (cm): 94 (L) X 81 (H) ✔ In Stock Capacity: 500lts Dimensions (cm): 94 (L) X 81 (H)",
    "inStock": true
  },
  {
    "id": "rt-giant_box_rgbx07_lid",
    "name": "Giant Box RGBX07 LID",
    "price": 13400,
    "priceText": "KShs 13,400.00",
    "category": "Material Handling",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/img-1-63.jpg",
    "desc": "Heavy-Duty Bulk Storage You Can Count On The Roto Giant Box is built for large-scale storage and transport of bulky items. Strong, spacious, and easy to clean, it’s ideal for use in agriculture, manufacturing, food processing, and logistics. Stackable and forklift-friendly for efficient handling. Heavy-Duty Bulk Storage You Can Count On The Roto Giant Box is built for large-scale storage and transport of bulky items. Strong, spacious, and easy to clean, it’s ideal for use in agriculture, manufacturing, food processing, and logistics. Stackable and forklift-friendly for efficient handling. Weight: 15kg Out of Stock Add to cartBuy now Share: Weight: 15kg",
    "inStock": false
  },
  {
    "id": "rt-giant_box_rgbx03",
    "name": "Giant Box RGBX03",
    "price": 16085,
    "priceText": "KShs 16,085.00",
    "category": "Material Handling",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Giant-Box-GBX03-With-Lid-1.jpg",
    "desc": "Heavy-Duty Bulk Storage You Can Count On The Roto Giant Box is built for large-scale storage and transport of bulky items. Strong, spacious, and easy to clean, it’s ideal for use in agriculture, manufacturing, food processing, and logistics. Stackable and forklift-friendly for efficient handling. Heavy-Duty Bulk Storage You Can Count On The Roto Giant Box is built for large-scale storage and transport of bulky items. Strong, spacious, and easy to clean, it’s ideal for use in agriculture, manufacturing, food processing, and logistics. Stackable and forklift-friendly for efficient handling. Capacity: 350lts Dimensions (cm): 99 (L) X 59 (B) X 61 (H) Weight: 4kgs Out of Stock Add to cartBuy now Share: Capacity: 350lts Dimensions (cm): 99 (L) X 59 (B) X 61 (H) Weight: 4kgs",
    "inStock": false
  },
  {
    "id": "rt-riser_short_sepr1",
    "name": "Riser Short SEPR1",
    "price": 9570,
    "priceText": "KShs 9,570.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Riser-Short-SEPR1.png",
    "desc": "A short riser extension designed for septic tanks and inspection chambers. The SEPR1 helps elevate the access point for easy inspection and maintenance. Made from UV-stabilized plastic for long-lasting underground durability and watertight performance. A short riser extension designed for septic tanks and inspection chambers. The SEPR1 helps elevate the access point for easy inspection and maintenance. Made from UV-stabilized plastic for long-lasting underground durability and watertight performance. Dimensions (cm): 64 (L) X 35 (H) ✔ In Stock Dimensions (cm): 64 (L) X 35 (H)",
    "inStock": true
  },
  {
    "id": "rt-riser_tall_sepr2",
    "name": "Riser Tall SEPR2",
    "price": 11485,
    "priceText": "KShs 11,485.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Riser-Short-SEPR1.png",
    "desc": "A tall riser designed to provide additional height for septic tanks or manholes, improving accessibility during maintenance. The SEPR2 is constructed from high-quality plastic for strength, water resistance, and long service life in underground systems. : A tall riser designed to provide additional height for septic tanks or manholes, improving accessibility during maintenance. The SEPR2 is constructed from high-quality plastic for strength, water resistance, and long service life in underground systems. Dimensions (cm): 64 (L) X 68 (H) ✔ In Stock Dimensions (cm): 64 (L) X 68 (H)",
    "inStock": true
  },
  {
    "id": "rt-riser_taller_sepr3",
    "name": "Riser Taller SEPR3",
    "price": 22970,
    "priceText": "KShs 22,970.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Riser-Short-SEPR1.png",
    "desc": "A large and extended riser ideal for deep septic tank or drainage systems. The SEPR3 allows easy access for inspection and servicing while ensuring a secure, watertight connection. Built for strength, reliability, and long-term performance. A large and extended riser ideal for deep septic tank or drainage systems. The SEPR3 allows easy access for inspection and servicing while ensuring a secure, watertight connection. Built for strength, reliability, and long-term performance. Dimensions (cm): 64 (L) X 98 (H) ✔ In Stock Dimensions (cm): 64 (L) X 98 (H)",
    "inStock": true
  },
  {
    "id": "rt-donkey_cart_rdc01",
    "name": "Donkey Cart RDC01",
    "price": 44660,
    "priceText": "KShs 44,660.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Donkey-Cart-RDC01.png",
    "desc": "A durable, well-balanced donkey cart designed for reliable transport of goods in rural or farm settings. Built from high-quality materials for strength and longevity, the RDC01 features an ergonomic design for easy maneuvering and efficient load carrying. Ideal for agricultural and market use. A durable, well-balanced donkey cart designed for reliable transport of goods in rural or farm settings. Built from high-quality materials for strength and longevity, the RDC01 features an ergonomic design for easy maneuvering and efficient load carrying. Ideal for agricultural and market use. Product without Cart Dimensions (cm): 180 (L) X 69 (B) X 68 (H) Weight: 50kg Out of Stock Product without Cart Dimensions (cm): 180 (L) X 69 (B) X 68 (H) Weight: 50kg",
    "inStock": false
  },
  {
    "id": "rt-milk_can_38lts_rmlk01",
    "name": "Milk Can 38lts RMLK01",
    "price": 3575,
    "priceText": "KShs 3,575.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2025/11/milk-can.png",
    "desc": "Safe. Strong. Dairy-Ready. Roto Milk Cans are designed for hygienic milk collection and transport. Made from food-grade plastic, they’re rust-free, lightweight, and easy to clean—perfect for dairy farms, cooperatives, and milk vendors. Built tough for daily handling on the go. Safe. Strong. Dairy-Ready. Roto Milk Cans are designed for hygienic milk collection and transport. Made from food-grade plastic, they’re rust-free, lightweight, and easy to clean—perfect for dairy farms, cooperatives, and milk vendors. Built tough for daily handling on the go. Capacity: 38lts Dimensions (cm): 32 (L) X 62 (H) Weight: 4kg ✔ In Stock Capacity: 38lts Dimensions (cm): 32 (L) X 62 (H) Weight: 4kg",
    "inStock": true
  },
  {
    "id": "rt-baby_tub_jbt001",
    "name": "Baby Tub JBT001",
    "price": 4470,
    "priceText": "KShs 4,470.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Baby-Tub-JBT01-2.png",
    "desc": "A safe and ergonomic baby bathing tub designed with smooth edges and a comfortable shape. Made from high-quality, non-toxic plastic, it’s easy to clean and lightweight — perfect for daily baby care routines. A safe and ergonomic baby bathing tub designed with smooth edges and a comfortable shape. Made from high-quality, non-toxic plastic, it’s easy to clean and lightweight — perfect for daily baby care routines. Dimensions (cm): 76 (L) X 38 (B) X 26 (H) Weight: 5kg ✔ In Stock Dimensions (cm): 76 (L) X 38 (B) X 26 (H) Weight: 5kg",
    "inStock": true
  },
  {
    "id": "rt-cattle_trough_ct001",
    "name": "Cattle Trough CT001",
    "price": 8045,
    "priceText": "KShs 8,045.00",
    "category": "Farming",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Cattle-Trough-CT001-1.png",
    "desc": "Durable Feeding & Watering Solutions for Livestock Roto Cattle Troughs are built to withstand tough farm conditions. Made from strong, UV-stabilized plastic, they are rust-free, easy to clean, and safe for animals. Ideal for feeding and watering cattle, goats, and other livestock—on any terrain. Durable Feeding & Watering Solutions for Livestock Roto Cattle Troughs are built to withstand tough farm conditions. Made from strong, UV-stabilized plastic, they are rust-free, easy to clean, and safe for animals. Ideal for feeding and watering cattle, goats, and other livestock—on any terrain. Dimensions (cm): 114 (L) X 58 (B) X 29 (H) Weight: 9kg ✔ In Stock Dimensions (cm): 114 (L) X 58 (B) X 29 (H) Weight: 9kg",
    "inStock": true
  },
  {
    "id": "rt-cattle_trough_ct004",
    "name": "Cattle Trough CT004",
    "price": 26250,
    "priceText": "KShs 26,250.00",
    "category": "Farming",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2024/06/Cattle-Trough-CT004.png",
    "desc": "Durable Feeding & Watering Solutions for Livestock Roto Cattle Troughs are built to withstand tough farm conditions. Made from strong, UV-stabilized plastic, they are rust-free, easy to clean, and safe for animals. Ideal for feeding and watering cattle, goats, and other livestock—on any terrain. Durable Feeding & Watering Solutions for Livestock Roto Cattle Troughs are built to withstand tough farm conditions. Made from strong, UV-stabilized plastic, they are rust-free, easy to clean, and safe for animals. Ideal for feeding and watering cattle, goats, and other livestock—on any terrain. Dimensions (cm): 206 (L) X 128 (B) X 68 (H) ✔ In Stock Add to cartBuy now Share: Dimensions (cm): 206 (L) X 128 (B) X 68 (H)",
    "inStock": true
  },
  {
    "id": "rt-hand_hole_4_ways_pmh02",
    "name": "Hand Hole 4 Ways PMH02",
    "price": 22000,
    "priceText": "KShs 22,000.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2023/03/Hand-Hole-4-Ways-PMH02.jpg",
    "desc": "A 4-way utility handhole ideal for complex underground cable and conduit systems. The PMH02 allows multiple access points, simplifying maintenance and cable management. Rugged, non-corrosive, and built to withstand harsh environmental conditions. A 4-way utility handhole ideal for complex underground cable and conduit systems. The PMH02 allows multiple access points, simplifying maintenance and cable management. Rugged, non-corrosive, and built to withstand harsh environmental conditions. 4 way outlets 10cm/15cm Dimensions (cm): 116 (L) X 114 (B) X 112 (H) Weight: 15kg ✔ In Stock 4 way outlets 10cm/15cm Dimensions (cm): 116 (L) X 114 (B) X 112 (H) Weight: 15kg",
    "inStock": true
  },
  {
    "id": "rt-3_ways_hand_hole_jpmh01",
    "name": "3 Ways Hand Hole JPMH01",
    "price": 26800,
    "priceText": "KShs 26,800.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2025/12/Roto-Handhole.png",
    "desc": "3 way outlets 10cm/15cm Dimensions (cm): 82 (L) X 66 (B) X 67 (H) Weight: 20kg ✔ In Stock 3 way outlets 10cm/15cm Dimensions (cm): 82 (L) X 66 (B) X 67 (H) Weight: 20kg",
    "inStock": true
  },
  {
    "id": "rt-3_ways_hand_hole_for_telcom_pmt01",
    "name": "3 Ways Hand Hole for Telcom PMT01",
    "price": 13545,
    "priceText": "KShs 13,545.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2025/12/Roto-Handhole.png",
    "desc": "3 way Dimensions (cm): 85 (L) X 69 (B) X 40 (H) ✔ In Stock 3 way Dimensions (cm): 85 (L) X 69 (B) X 40 (H)",
    "inStock": true
  },
  {
    "id": "rt-inspection_chamber_pic04",
    "name": "Inspection Chamber PIC04",
    "price": 26800,
    "priceText": "KShs 26,800.00",
    "category": "Products",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2025/12/IMG_2595-scaled.png",
    "desc": ": Dimensions (cm): 83 (L) X 102 (H) ✔ In Stock Dimensions (cm): 83 (L) X 102 (H)",
    "inStock": true
  },
  {
    "id": "rt-open_tank_2500_with_lid_rop2",
    "name": "OPEN Tank 2500 WITH LID ROP2",
    "price": 57420,
    "priceText": "KShs 57,420.00 – KShs 60,291.00",
    "category": "Water Storage",
    "img": "https://www.rotomoulders.com/wp-content/uploads/2024/03/open-tank3.png",
    "desc": "Easy Access. Easy Transport. Maximum Versatility. Roto Open Tanks are perfect for mixing, washing, and temporary storage across farms and industrial sites. Their open-top design allows quick access and cleaning, while their stackable structure when empty makes bulk transport and storage highly efficient. Easy Access. Easy Transport. Maximum Versatility. Roto Open Tanks are perfect for mixing, washing, and temporary storage across farms and industrial sites. Their open-top design allows quick access and cleaning, while their stackable structure when empty makes bulk transport and storage highly efficient. ✔ In Stock Add to cartBuy now",
    "inStock": true
  }
];


function readCart(){
  try{ return JSON.parse(localStorage.getItem('rtm_cart') || '[]'); }catch(e){ return []; }
}
function writeCart(items){
  localStorage.setItem('rtm_cart', JSON.stringify(items));
  updateCartBadge();
}
function cartCount(){
  return readCart().reduce((s,i)=>s + (i.qty||0), 0);
}
function updateCartBadge(){
  const el = document.querySelector('[data-cart-count]');
  if(!el) return;
  el.textContent = String(cartCount());
  el.style.display = cartCount() ? 'flex' : 'none';
}

// Wishlist (simple local demo using localStorage)
function readWishlist(){
  try{ return JSON.parse(localStorage.getItem('rtm_wishlist') || '[]'); }catch(e){ return []; }
}
function writeWishlist(items){
  localStorage.setItem('rtm_wishlist', JSON.stringify(items));
}
function isWished(id){
  return readWishlist().includes(id);
}
function toggleWishlist(id){
  const w = readWishlist();
  const idx = w.indexOf(id);
  if(idx >= 0) w.splice(idx, 1);
  else w.push(id);
  writeWishlist(w);
  return idx < 0; // now wished?
}

async function loadProducts(){
  return PRODUCTS;
}

function addToCart(product, qty=1){
  const cart = readCart();
  const found = cart.find(i => i.id === product.id);
  if(found){ found.qty += qty; }
  else{ cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty }); }
  writeCart(cart);
}

function removeFromCart(id){
  const cart = readCart().filter(i => i.id !== id);
  writeCart(cart);
}

function setQty(id, qty){
  const cart = readCart();
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty = Math.max(1, Number(qty || 1));
  writeCart(cart);
}

function cartTotals(){
  const cart = readCart();
  const subtotal = cart.reduce((s,i)=> s + (i.price * i.qty), 0);
  const delivery = cart.length ? 1500 : 0;
  const total = subtotal + delivery;
  return { subtotal, delivery, total };
}

function qs(name){
  const u = new URL(window.location.href);
  return u.searchParams.get(name);
}

async function renderFeatured(){
  const mount = document.querySelector('[data-featured]');
  if(!mount) return;
  const products = await loadProducts();
  const featured = products.slice(0, 6);
  // On the homepage, keep cards clean and let users open a dedicated product page for full details.
  mount.innerHTML = featured.map(p => cardHTML(p, true)).join('');
  mount.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = btn.getAttribute('data-add');
      const prod = featured.find(x=>x.id===id);
      addToCart(prod, 1);
      toast(`${prod.name} added to cart`);
    });
  });

  mount.querySelectorAll('[data-wish]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('data-wish');
      const nowWished = toggleWishlist(id);
      btn.classList.toggle('wished', nowWished);
      btn.querySelector('.heart').textContent = nowWished ? '♥' : '♡';
      btn.querySelector('.wishText').textContent = nowWished ? 'In Wishlist' : 'Add to Wishlist';
      toast(nowWished ? 'Added to wishlist' : 'Removed from wishlist');
    });
  });
}

async function renderProducts(){
  const mount = document.querySelector('[data-products]');
  if(!mount) return;

  const products = await loadProducts();
  const category = qs('category') || 'All';

  const cats = ['All', ...Array.from(new Set(products.map(p=>p.category)))];
  const filter = document.querySelector('[data-category-filter]');
  if(filter){
    filter.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
    filter.value = category;
    filter.addEventListener('change', ()=>{
      const u = new URL(window.location.href);
      if(filter.value === 'All') u.searchParams.delete('category');
      else u.searchParams.set('category', filter.value);
      window.location.href = u.toString();
    });
  }

  const shown = category === 'All' ? products : products.filter(p => p.category === category);
  mount.innerHTML = shown.map(p => cardHTML(p, true)).join('');
  mount.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('data-add');
      const prod = shown.find(x=>x.id===id);
      addToCart(prod, 1);
      toast(`${prod.name} added to cart`);
    });
  });
  mount.querySelectorAll('[data-view]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      // allow normal navigation
    });
  });

  mount.querySelectorAll('[data-wish]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('data-wish');
      const nowWished = toggleWishlist(id);
      btn.classList.toggle('wished', nowWished);
      btn.querySelector('.heart').textContent = nowWished ? '♥' : '♡';
      btn.querySelector('.wishText').textContent = nowWished ? 'In Wishlist' : 'Add to Wishlist';
      toast(nowWished ? 'Added to wishlist' : 'Removed from wishlist');
    });
  });
}

function cardHTML(p, linkToProduct=false){
  const href = linkToProduct ? `product.html?id=${encodeURIComponent(p.id)}` : 'products.html';
  const inStock = (p.inStock !== false);
  const stockText = inStock ? 'In stock' : 'Out of stock';
  const stockClass = inStock ? 'in' : 'out';
  const wishClass = isWished(p.id) ? 'wished' : '';
  const wishText = isWished(p.id) ? 'In Wishlist' : 'Add to Wishlist';
  return `
  <article class="card">
    <a class="thumb" href="${href}" data-view="${p.id}" aria-label="${escapeHtml(p.name)}">
      <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
    </a>
    <div class="body">
      <div class="meta">
        <span class="chip">${escapeHtml(p.category)}</span>
        <span class="price">${p.priceText ? escapeHtml(p.priceText) : fmtKES.format(p.price)}</span>
      </div>
      <h4 style="margin:10px 0 0;font-size:16px;line-height:1.3">
        <a href="${href}" style="color:inherit;text-decoration:none">${escapeHtml(p.name)}</a>
      </h4>
      <div class="stock ${stockClass}">
        <span class="mark" aria-hidden="true">${inStock ? '✓' : '×'}</span>
        <span>${stockText}</span>
      </div>
      <button class="wish ${wishClass}" type="button" data-wish="${p.id}" aria-label="${wishText}">
        <span class="heart" aria-hidden="true">${isWished(p.id) ? '♥' : '♡'}</span>
        <span class="wishText">${wishText}</span>
      </button>
    </div>
    <div class="foot">
      <a class="btn" href="${href}">Details</a>
      <button class="btn primary" data-add="${p.id}" type="button" ${inStock ? '' : 'disabled'}>${inStock ? 'Add to cart' : 'Out of stock'}</button>
    </div>
  </article>`;
}



function parseProductDesc(desc, name){
  const raw = (desc || '').replace(/\s+/g, ' ').trim();
  if(!raw) return { intro:'', body:'', specs:{} };

  // Intro = first sentence (if reasonably short)
  let intro = raw;
  const dot = raw.indexOf('.');
  if(dot !== -1 && dot < 140){
    intro = raw.slice(0, dot + 1);
  } else {
    const nl = raw.indexOf('\n');
    if(nl !== -1 && nl < 140) intro = raw.slice(0, nl).trim();
  }

  let body = raw;
  const specs = {};

  const grab = (regex, key) => {
    const m = body.match(regex);
    if(m && m[1]){
      specs[key] = m[1].trim();
      body = body.replace(m[0], ' ').trim();
    }
  };

  // Try to extract common specs from the tail of description
  grab(/Capacity\s*:\s*([^\.]+)/i, 'Litres');
  grab(/Size\s*\(Litres\)\s*:?\s*([^\.]+)/i, 'Sizes');
  grab(/Dimensions\s*\([^\)]*\)\s*:?\s*([^\.]+)/i, 'Dimensions');
  grab(/Dimensions\s*:?\s*([^\.]+)/i, 'Dimensions');
  grab(/Weight\s*:?\s*([^\.]+)/i, 'Weight');

  // Fallback litres from product name if not present
  if(!specs.Litres){
    const m = (name || raw).match(/(\d[\d,]*)\s*(?:ltrs|litres|litre|l)\b/i);
    if(m) specs.Litres = m[1].replace(/,/g,'') + ' Litres';
  }

  // Remove intro from body if it appears at the start
  if(intro && body.toLowerCase().startsWith(intro.toLowerCase())){
    body = body.slice(intro.length).trim();
  }

  return { intro:intro.trim(), body:body.trim(), specs };
}


async function renderProductPage(){
  const mount = document.querySelector('[data-product]');
  if(!mount) return;
  const id = qs('id');
  const products = await loadProducts();
  const p = products.find(x=>x.id===id) || products[0];
  const inStock = (p.inStock !== false);
  const stockText = inStock ? 'In stock' : 'Out of stock';
  const stockClass = inStock ? 'in' : 'out';
  const wishText = isWished(p.id) ? 'In Wishlist' : 'Add to Wishlist';

  mount.innerHTML = `
    <div class="hero-grid">
      <div class="hero-card">
        <div class="imgwrap" style="aspect-ratio:1/1;background:#111827">
          <img src="${p.img}" alt="${escapeHtml(p.name)}" style="width:100%;height:100%;object-fit:cover">
        </div>
      </div>
      <div class="hero-card">
        <div class="hero-copy">
          <div class="kicker"><span>${escapeHtml(p.category)}</span></div>
          <h2 style="font-size:30px;margin-top:12px">${escapeHtml(p.name)}</h2>
          <div class="stock ${stockClass}">
            <span class="mark" aria-hidden="true">${inStock ? '✓' : '×'}</span>
            <span>${stockText}</span>
          </div>
          
    ${(() => {
      const parsed = parseProductDesc(p.desc, p.name);
      const specOrder = ['Litres','Dimensions','Sizes'];
      const labelMap = { Litres:'Litres', Dimensions:'Dimensions', Sizes:'Size' };
      const rows = specOrder
        .map((k)=>[k, parsed.specs[k]])
        .filter(([k,v])=>v && String(v).trim().length)
        .map(([k,v])=>`<tr><th>${escapeHtml(labelMap[k]||k)}</th><td>${escapeHtml(v)}</td></tr>`)
        .join('');
      const specsTable = rows ? `
        <div class="table-wrap">
          <h3 class="section-title">Specifications</h3>
          <table class="spec-table" role="table">
            <tbody>${rows}</tbody>
          </table>
        </div>` : '';
      const overview = parsed.intro ? `
        <div class="table-wrap">
          <h3 class="section-title">Overview</h3>
          <table class="info-table" role="table">
            <tbody>
              <tr>
                <th>Key message</th>
                <td><span class="blue-bold">${escapeHtml(parsed.intro)}</span></td>
              </tr>
            </tbody>
          </table>
        </div>` : '';
      const bodyHtml = parsed.body ? `<p class="desc">${escapeHtml(parsed.body)}</p>` : '';
      return `${overview}${specsTable}${bodyHtml}`;
    })()}

          <button class="wish ${isWished(p.id) ? 'wished' : ''}" type="button" data-wish-one aria-label="${wishText}">
            <span class="heart" aria-hidden="true">${isWished(p.id) ? '♥' : '♡'}</span>
            <span class="wishText">${wishText}</span>
          </button>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;flex-wrap:wrap">
            <div>
              <div class="small">Price</div>
              <div style="font-weight:950;font-size:26px">${p.priceText ? escapeHtml(p.priceText) : fmtKES.format(p.price)}</div>
            </div>
            <div style="display:flex;gap:10px;align-items:center">
              <input class="input" type="number" min="1" value="1" style="max-width:110px" data-qty>
              <button class="btn primary" type="button" data-add-one ${inStock ? '' : 'disabled'}>${inStock ? 'Add to cart' : 'Out of stock'}</button>
            </div>
          </div>
          <div style="margin-top:14px" class="notice">
            Need help choosing size & fittings? Chat with us on WhatsApp.
          </div>
        </div>
      </div>
    </div>
  `;

  const qtyEl = mount.querySelector('[data-qty]');
  mount.querySelector('[data-add-one]').addEventListener('click', ()=>{
    addToCart(p, Number(qtyEl.value || 1));
    toast(`${p.name} added to cart`);
  });

  const wishBtn = mount.querySelector('[data-wish-one]');
  if(wishBtn){
    wishBtn.addEventListener('click', ()=>{
      const nowWished = toggleWishlist(p.id);
      wishBtn.classList.toggle('wished', nowWished);
      wishBtn.querySelector('.heart').textContent = nowWished ? '♥' : '♡';
      wishBtn.querySelector('.wishText').textContent = nowWished ? 'In Wishlist' : 'Add to Wishlist';
      toast(nowWished ? 'Added to wishlist' : 'Removed from wishlist');
    });
  }
}

function toast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position='fixed';
  t.style.left='50%';
  t.style.bottom='86px';
  t.style.transform='translateX(-50%)';
  t.style.background='rgba(17,24,39,.95)';
  t.style.color='#fff';
  t.style.padding='10px 12px';
  t.style.borderRadius='999px';
  t.style.fontWeight='850';
  t.style.zIndex='100';
  t.style.boxShadow='0 18px 30px rgba(0,0,0,.25)';
  document.body.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transition='opacity .25s'; }, 1100);
  setTimeout(()=>t.remove(), 1450);
}

function escapeHtml(s){
  return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#039;");
}

function renderCartPage(){
  const mount = document.querySelector('[data-cart]');
  if(!mount) return;
  const cart = readCart();

  if(!cart.length){
    mount.innerHTML = `<div class="hero-card" style="padding:18px">
      <h3 style="margin:0 0 6px">Your cart is empty</h3>
      <p class="lead" style="margin:0 0 14px">Browse products and add items to start your order.</p>
      <a class="btn primary" href="products.html">Shop products</a>
    </div>`;
    return;
  }

  const { subtotal, delivery, total } = cartTotals();

  mount.innerHTML = `
    <div class="hero-card" style="padding:18px">
      <table class="table" aria-label="Cart items">
        <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th></th></tr></thead>
        <tbody>
          ${cart.map(i=>`
            <tr>
              <td style="display:flex;align-items:center;gap:10px">
                <img src="${i.img}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:14px;border:1px solid var(--border)">
                <div>
                  <div style="font-weight:900">${escapeHtml(i.name)}</div>
                  <div class="small">${fmtKES.format(i.price)} each</div>
                </div>
              </td>
              <td style="width:130px">
                <input class="input" type="number" min="1" value="${i.qty}" data-qty="${i.id}">
              </td>
              <td>${fmtKES.format(i.price * i.qty)}</td>
              <td style="width:90px">
                <button class="btn" type="button" data-remove="${i.id}">Remove</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr><td colspan="2"></td><td>Subtotal</td><td>${fmtKES.format(subtotal)}</td></tr>
          <tr><td colspan="2"></td><td>Delivery (est.)</td><td>${fmtKES.format(delivery)}</td></tr>
          <tr><td colspan="2"></td><td>Total</td><td>${fmtKES.format(total)}</td></tr>
        </tfoot>
      </table>
      <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:14px">
        <a class="btn" href="products.html">Continue shopping</a>
        <a class="btn primary" href="checkout.html">Checkout</a>
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-remove]').forEach(b=>{
    b.addEventListener('click', ()=>{
      removeFromCart(b.getAttribute('data-remove'));
      renderCartPage();
      toast('Item removed');
    });
  });

  mount.querySelectorAll('[data-qty]').forEach(inp=>{
    inp.addEventListener('change', ()=>{
      setQty(inp.getAttribute('data-qty'), inp.value);
      renderCartPage();
    });
  });
}

function renderCheckoutPage(){
  const mount = document.querySelector('[data-checkout]');
  if(!mount) return;
  const cart = readCart();
  if(!cart.length){
    mount.innerHTML = `<div class="hero-card" style="padding:18px">
      <h3 style="margin:0 0 6px">No items to checkout</h3>
      <p class="lead" style="margin:0 0 14px">Add products to your cart first.</p>
      <a class="btn primary" href="products.html">Shop products</a>
    </div>`;
    return;
  }
  const { subtotal, delivery, total } = cartTotals();

  mount.innerHTML = `
  <div class="hero-grid">
    <div class="hero-card" style="padding:18px">
      <h3 style="margin:0 0 10px">Delivery details</h3>
      <form class="form" id="checkoutForm">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <input class="input" required name="firstName" placeholder="First name">
          <input class="input" required name="lastName" placeholder="Last name">
        </div>
        <input class="input" required name="phone" placeholder="Phone (e.g. 0712 345 678)">
        <input class="input" required name="email" type="email" placeholder="Email">
        <input class="input" required name="county" placeholder="County">
        <input class="input" required name="town" placeholder="Town / Estate">
        <textarea name="notes" class="input" placeholder="Order notes (optional)"></textarea>

        <div class="notice">
          This checkout sends your order details to us on WhatsApp for fast confirmation and delivery scheduling.
        </div>

        <button class="btn primary" type="submit">Place order via WhatsApp</button>
      </form>
    </div>

    <div class="hero-card" style="padding:18px">
      <h3 style="margin:0 0 10px">Order summary</h3>
      <div class="small" style="margin-bottom:10px">Items</div>
      <div style="display:grid;gap:10px">
        ${cart.map(i=>`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div style="display:flex;align-items:center;gap:10px">
              <img src="${i.img}" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:14px;border:1px solid var(--border)">
              <div>
                <div style="font-weight:900">${escapeHtml(i.name)}</div>
                <div class="small">Qty ${i.qty} • ${fmtKES.format(i.price)} each</div>
              </div>
            </div>
            <div style="font-weight:900">${fmtKES.format(i.price*i.qty)}</div>
          </div>
        `).join('')}
      </div>
      <div class="hr" style="background:var(--border)"></div>
      <div style="display:grid;gap:6px">
        <div style="display:flex;justify-content:space-between"><span class="small">Subtotal</span><strong>${fmtKES.format(subtotal)}</strong></div>
        <div style="display:flex;justify-content:space-between"><span class="small">Delivery (est.)</span><strong>${fmtKES.format(delivery)}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:18px"><span><strong>Total</strong></span><strong>${fmtKES.format(total)}</strong></div>
      </div>
      <a class="btn" style="margin-top:12px" href="cart.html">Back to cart</a>
    </div>
  </div>
  `;

  const form = document.getElementById('checkoutForm');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const lines = [
      `Hi Roto Tank Moulders, I'd like to place an order:`,
      ``,
      ...cart.map(i => `- ${i.name} (Qty ${i.qty}) = ${fmtKES.format(i.price*i.qty)}`),
      ``,
      `Subtotal: ${fmtKES.format(subtotal)}`,
      `Delivery (est.): ${fmtKES.format(delivery)}`,
      `Total: ${fmtKES.format(total)}`,
      ``,
      `Customer: ${data.firstName} ${data.lastName}`,
      `Phone: ${data.phone}`,
      `Location: ${data.town}, ${data.county}`,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter(Boolean);

    const msg = encodeURIComponent(["Hi Roto Tank Moulders! I need help with tanks.", "", ...lines].join("\n"));

    window.location.href = `https://wa.me/254706516587?text=${msg}`;
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  updateCartBadge();
  renderFeatured();
  renderProducts();
  renderProductPage();
  renderCartPage();
  renderCheckoutPage();
});

// Scroll-to-top button
(function(){
  document.addEventListener("DOMContentLoaded", function(){
    var btn = document.getElementById("scrollTopBtn");
    if(!btn) return;
    function toggle(){
      if(window.scrollY > 300){ btn.style.display = "flex"; }
      else { btn.style.display = "none"; }
    }
    window.addEventListener("scroll", toggle);
    toggle();
    btn.addEventListener("click", function(){
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();

// Mobile menu toggle
(function(){
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  const close = () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
  };
  const toggle = () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true':'false');
  };

  btn.addEventListener('click', toggle);
  // close when clicking a link
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  // close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  // close if resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) close();
  });
})();
