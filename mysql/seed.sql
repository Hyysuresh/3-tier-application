-- MySQL Seed Data for Gadget Store
USE gadget_store;

-- Clear existing data (safely disabling constraints first)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE reviews;
TRUNCATE TABLE products;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Insert Categories
INSERT INTO categories (id, name, slug) VALUES
(1, 'Audio Gear', 'audio-gear'),
(2, 'Wearables', 'wearables'),
(3, 'Smart Home', 'smart-home'),
(4, 'Ergonomics', 'ergonomics');

-- 2. Insert Products
INSERT INTO products (id, name, description, price, image_url, category_id, stock, rating) VALUES
(1, 'AeroBuds Pro', 'Next-generation wireless earbuds with ultra-responsive Active Noise Cancellation (ANC), custom-tuned high-fidelity drivers, and a sleek matte-black wireless charging case. Features 8-hour battery life and fast charge support.', 149.99, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 1, 45, 4.8),
(2, 'Vortex SoundBar', 'A minimal surround-sound bar with cinematic 3D spatial audio, built-in dual subwoofers, and dynamic ambient lighting sync. Seamlessly connects to TVs, phones, and consoles via HDMI, Optical, or Bluetooth.', 299.99, 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 1, 20, 4.5),
(3, 'Chronos Watch V2', 'A premium titanium-cased smartwatch featuring a bright 1.4-inch AMOLED display, advanced multi-sport tracking, built-in GPS, and continuous heart-rate monitoring. Water-resistant up to 50 meters with up to 10 days of battery life.', 249.99, 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 2, 30, 4.7),
(4, 'Pulse Band', 'Minimalist health tracker designed to blend in. Track your steps, sleep patterns, and daily active minutes with an elegant, paper-thin e-ink display. Synchronizes instantly with your fitness metrics.', 79.99, 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 2, 60, 4.2),
(5, 'Aura Ambient Bulb', 'Intelligent LED smart bulb that fits standard sockets. Offers 16 million colors, custom presets, and circadian lighting transitions that align with natural sunlight. Easily controlled via voice commands or app scheduling.', 24.99, 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 3, 150, 4.6),
(6, 'Nova Smart Hub', 'The sleek command center for your entire smart home. Control lighting, temperature, cameras, and music from a vibrant 7-inch touchscreen. Includes built-in voice assistant and high-quality speaker array.', 119.99, 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 3, 15, 4.3),
(7, 'Keystone Mechanical Keyboard', 'Crafted for creators and developers. This 75% mechanical keyboard features a brushed walnut frame, hot-swappable tactile brown switches, pre-lubed stabilizers, and subtle warm-white backlighting.', 189.99, 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 4, 25, 4.9),
(8, 'Glide Ergonomic Mouse', 'Redefine productivity with this 57-degree vertical ergonomic mouse. Designed to reduce wrist strain, it features a precision trackwheel, silent click switches, and an adjustable DPI sensor up to 4000.', 69.99, 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', 4, 40, 4.4);

-- 3. Insert Reviews
INSERT INTO reviews (product_id, reviewer_name, rating, comment) VALUES
(1, 'Aman Sharma', 5, 'The active noise cancellation is top notch, better than my previous expensive headphones. Extremely comfortable for long hours.'),
(1, 'Priya Patel', 4, 'Very good sound quality, but the charging case easily gets fingerprint smudges. Overall, amazing purchase.'),
(2, 'Kabir Malhotra', 5, 'Transformed my movie watching experience. The spatial sound makes you feel you are in a cinema. High quality build too.'),
(3, 'Sneha Rao', 4, 'Superb build quality and looks premium. Battery easily lasts 8-9 days under normal use. GPS takes a few seconds to lock in though.'),
(3, 'Rohan Gupta', 5, 'Incredible smartwatch! The AMOLED display is stunning and readable even in bright daylight.'),
(5, 'Ishaan Sen', 5, 'Very bright and easy to connect. The sunrise automation works perfectly every morning.'),
(7, 'Divya Nair', 5, 'Hands down the best keyboard I have ever typed on. The wooden frame is gorgeous and it sounds absolutely divine.'),
(7, 'Arjun Singh', 5, 'The walnut frame matches my desk setup perfectly. Brown switches feel soft and tactile. Worth every rupee!'),
(8, 'Meera Joshi', 4, 'Took me 2 days to get used to the vertical shape, but now my wrist pain is gone. Excellent build quality.');
