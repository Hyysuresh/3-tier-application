"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

// 1. Initial Local Mock Data (Matches MySQL seeds for graceful fallback)
const MOCK_CATEGORIES = [
  { id: 1, name: "Audio Gear", slug: "audio-gear" },
  { id: 2, name: "Wearables", slug: "wearables" },
  { id: 3, name: "Smart Home", slug: "smart-home" },
  { id: 4, name: "Ergonomics", slug: "ergonomics" }
];

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "AeroBuds Pro",
    description: "Next-generation wireless earbuds with ultra-responsive Active Noise Cancellation (ANC), custom-tuned high-fidelity drivers, and a sleek matte-black wireless charging case. Features 8-hour battery life and fast charge support.",
    price: 149.99,
    image_url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 1,
    category_name: "Audio Gear",
    stock: 45,
    rating: 4.8
  },
  {
    id: 2,
    name: "Vortex SoundBar",
    description: "A minimal surround-sound bar with cinematic 3D spatial audio, built-in dual subwoofers, and dynamic ambient lighting sync. Seamlessly connects to TVs, phones, and consoles via HDMI, Optical, or Bluetooth.",
    price: 299.99,
    image_url: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 1,
    category_name: "Audio Gear",
    stock: 20,
    rating: 4.5
  },
  {
    id: 3,
    name: "Chronos Watch V2",
    description: "A premium titanium-cased smartwatch featuring a bright 1.4-inch AMOLED display, advanced multi-sport tracking, built-in GPS, and continuous heart-rate monitoring. Water-resistant up to 50 meters with up to 10 days of battery life.",
    price: 249.99,
    image_url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 2,
    category_name: "Wearables",
    stock: 30,
    rating: 4.7
  },
  {
    id: 4,
    name: "Pulse Band",
    description: "Minimalist health tracker designed to blend in. Track your steps, sleep patterns, and daily active minutes with an elegant, paper-thin e-ink display. Synchronizes instantly with your fitness metrics.",
    price: 79.99,
    image_url: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 2,
    category_name: "Wearables",
    stock: 60,
    rating: 4.2
  },
  {
    id: 5,
    name: "Aura Ambient Bulb",
    description: "Intelligent LED smart bulb that fits standard sockets. Offers 16 million colors, custom presets, and circadian lighting transitions that align with natural sunlight. Easily controlled via voice commands or app scheduling.",
    price: 24.99,
    image_url: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 3,
    category_name: "Smart Home",
    stock: 150,
    rating: 4.6
  },
  {
    id: 6,
    name: "Nova Smart Hub",
    description: "The sleek command center for your entire smart home. Control lighting, temperature, cameras, and music from a vibrant 7-inch touchscreen. Includes built-in voice assistant and high-quality speaker array.",
    price: 119.99,
    image_url: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 3,
    category_name: "Smart Home",
    stock: 15,
    rating: 4.3
  },
  {
    id: 7,
    name: "Keystone Mechanical Keyboard",
    description: "Crafted for creators and developers. This 75% mechanical keyboard features a brushed walnut frame, hot-swappable tactile brown switches, pre-lubed stabilizers, and subtle warm-white backlighting.",
    price: 189.99,
    image_url: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 4,
    category_name: "Ergonomics",
    stock: 25,
    rating: 4.9
  },
  {
    id: 8,
    name: "Glide Ergonomic Mouse",
    description: "Redefine productivity with this 57-degree vertical ergonomic mouse. Designed to reduce wrist strain, it features a precision trackwheel, silent click switches, and an adjustable DPI sensor up to 4000.",
    price: 69.99,
    image_url: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    category_id: 4,
    category_name: "Ergonomics",
    stock: 40,
    rating: 4.4
  }
];

const MOCK_REVIEWS = [
  { id: 1, product_id: 1, reviewer_name: "Aman Sharma", rating: 5, comment: "The active noise cancellation is top notch, better than my previous expensive headphones. Extremely comfortable for long hours.", created_at: new Date().toISOString() },
  { id: 2, product_id: 1, reviewer_name: "Priya Patel", rating: 4, comment: "Very good sound quality, but the charging case easily gets fingerprint smudges. Overall, amazing purchase.", created_at: new Date().toISOString() },
  { id: 3, product_id: 2, reviewer_name: "Kabir Malhotra", rating: 5, comment: "Transformed my movie watching experience. The spatial sound makes you feel you are in a cinema. High quality build too.", created_at: new Date().toISOString() },
  { id: 4, product_id: 3, reviewer_name: "Sneha Rao", rating: 4, comment: "Superb build quality and looks premium. Battery easily lasts 8-9 days under normal use. GPS takes a few seconds to lock in though.", created_at: new Date().toISOString() },
  { id: 5, product_id: 3, reviewer_name: "Rohan Gupta", rating: 5, comment: "Incredible smartwatch! The AMOLED display is stunning and readable even in bright daylight.", created_at: new Date().toISOString() },
  { id: 6, product_id: 5, reviewer_name: "Ishaan Sen", rating: 5, comment: "Very bright and easy to connect. The sunrise automation works perfectly every morning.", created_at: new Date().toISOString() },
  { id: 7, product_id: 7, reviewer_name: "Divya Nair", rating: 5, comment: "Hands down the best keyboard I have ever typed on. The wooden frame is gorgeous and it sounds absolutely divine.", created_at: new Date().toISOString() },
  { id: 8, product_id: 7, reviewer_name: "Arjun Singh", rating: 5, comment: "The walnut frame matches my desk setup perfectly. Brown switches feel soft and tactile. Worth every rupee!", created_at: new Date().toISOString() },
  { id: 9, product_id: 8, reviewer_name: "Meera Joshi", rating: 4, comment: "Took me 2 days to get used to the vertical shape, but now my wrist pain is gone. Excellent build quality.", created_at: new Date().toISOString() }
];

const BACKEND_URL = "http://localhost:3001/api";

export default function Home() {
  // Page Tabs
  const [activeTab, setActiveTab] = useState("store"); // 'store' or 'admin'
  
  // Data State
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [backendStatus, setBackendStatus] = useState("checking"); // 'checking' | 'online' | 'offline'
  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  
  // Forms State
  // New Product Form
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "1",
    stock: "10",
    image_url: ""
  });
  
  // New Review Form
  const [newReview, setNewReview] = useState({
    reviewer_name: "",
    rating: "5",
    comment: ""
  });

  // Check Backend Server Status on Mount & Load initial data
  useEffect(() => {
    checkBackendAndLoadData();
  }, []);

  const checkBackendAndLoadData = async () => {
    setLoading(true);
    try {
      const statusRes = await fetch("http://localhost:3001/health", { signal: AbortSignal.timeout(3000) });
      if (statusRes.ok) {
        setBackendStatus("online");
        await loadOnlineData();
      } else {
        throw new Error("Backend responded with error status");
      }
    } catch (err) {
      console.warn("Backend offline, falling back to standalone mockup state.", err.message);
      setBackendStatus("offline");
      loadOfflineData();
    } finally {
      setLoading(false);
    }
  };

  const loadOnlineData = async () => {
    try {
      const [catsRes, prodsRes] = await Promise.all([
        fetch(`${BACKEND_URL}/categories`),
        fetch(`${BACKEND_URL}/products`)
      ]);
      const cats = await catsRes.json();
      const prods = await prodsRes.json();
      setCategories(cats);
      setProducts(prods);
    } catch (error) {
      console.error("Error loading live data, using fallbacks:", error);
      loadOfflineData();
    }
  };

  const loadOfflineData = () => {
    // If running offline, populate state from local mocks if empty
    if (categories.length === 0) setCategories(MOCK_CATEGORIES);
    
    // Store in local storage to keep state persistent across refreshes in offline mode
    const storedProducts = localStorage.getItem("local_products");
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(MOCK_PRODUCTS);
      localStorage.setItem("local_products", JSON.stringify(MOCK_PRODUCTS));
    }

    const storedReviews = localStorage.getItem("local_reviews");
    if (!storedReviews) {
      localStorage.setItem("local_reviews", JSON.stringify(MOCK_REVIEWS));
    }
  };

  // Trigger search and filter refetch (if online, we can fetch, if offline we filter client-side)
  const fetchFilteredProducts = async (cat = selectedCategory, search = searchQuery) => {
    if (backendStatus === "online") {
      setLoading(true);
      try {
        let url = `${BACKEND_URL}/products?`;
        if (cat !== "all") url += `category=${cat}&`;
        if (search) url += `search=${encodeURIComponent(search)}`;
        
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error searching products:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (backendStatus === "online") {
      const delayDebounce = setTimeout(() => {
        fetchFilteredProducts(selectedCategory, searchQuery);
      }, 300);
      return () => clearTimeout(delayDebounce);
    }
  }, [searchQuery, selectedCategory, backendStatus]);

  // Client side filtering for offline fallback
  const getFilteredProductsOffline = () => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" ||
        p.category_name?.toLowerCase() === selectedCategory.replace("-", " ").toLowerCase() ||
        (selectedCategory === "audio-gear" && p.category_id === 1) ||
        (selectedCategory === "wearables" && p.category_id === 2) ||
        (selectedCategory === "smart-home" && p.category_id === 3) ||
        (selectedCategory === "ergonomics" && p.category_id === 4);

      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  };

  const displayedProducts = backendStatus === "online" ? products : getFilteredProductsOffline();

  // Fetch reviews for specific product
  const loadProductReviews = async (productId) => {
    if (backendStatus === "online") {
      try {
        const res = await fetch(`${BACKEND_URL}/products/${productId}/reviews`);
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      }
    } else {
      const allLocalReviews = JSON.parse(localStorage.getItem("local_reviews") || "[]");
      const filtered = allLocalReviews.filter(r => r.product_id === productId);
      setReviews(filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    loadProductReviews(product.id);
  };

  // Add Product Form handler
  const handleCreateProductSubmit = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert("Name and Price are required.");
      return;
    }

    if (backendStatus === "online") {
      try {
        const res = await fetch(`${BACKEND_URL}/products`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProduct)
        });
        if (res.ok) {
          const created = await res.json();
          setProducts([created, ...products]);
          resetProductForm();
          alert("Product added successfully!");
        } else {
          const err = await res.json();
          alert("Error: " + err.error);
        }
      } catch (error) {
        console.error("Error creating product:", error);
      }
    } else {
      // Offline local storage operation
      const catName = categories.find(c => c.id === parseInt(newProduct.category_id))?.name || "Other";
      const createdOffline = {
        id: Date.now(),
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        image_url: newProduct.image_url || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60",
        category_id: parseInt(newProduct.category_id),
        category_name: catName,
        stock: parseInt(newProduct.stock) || 0,
        rating: 0
      };

      const updated = [createdOffline, ...products];
      setProducts(updated);
      localStorage.setItem("local_products", JSON.stringify(updated));
      resetProductForm();
      alert("Product added successfully (Local Mock Mode)!");
    }
  };

  const resetProductForm = () => {
    setNewProduct({
      name: "",
      description: "",
      price: "",
      category_id: "1",
      stock: "10",
      image_url: ""
    });
  };

  // Delete Product handler
  const handleDeleteProduct = async (productId) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    if (backendStatus === "online") {
      try {
        const res = await fetch(`${BACKEND_URL}/products/${productId}`, {
          method: "DELETE"
        });
        if (res.ok) {
          setProducts(products.filter(p => p.id !== productId));
          alert("Product deleted successfully!");
        } else {
          alert("Failed to delete product.");
        }
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    } else {
      const updated = products.filter(p => p.id !== productId);
      setProducts(updated);
      localStorage.setItem("local_products", JSON.stringify(updated));
      alert("Product deleted successfully (Local Mock Mode)!");
    }
  };

  // Write Review Submit handler
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.reviewer_name || !newReview.comment) {
      alert("Name and Review Comment are required.");
      return;
    }

    if (backendStatus === "online") {
      try {
        const res = await fetch(`${BACKEND_URL}/products/${selectedProduct.id}/reviews`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newReview)
        });
        if (res.ok) {
          const responseData = await res.json();
          
          // Refresh reviews
          await loadProductReviews(selectedProduct.id);

          // Update main products listing with the new average rating
          const updatedProducts = products.map(p => {
            if (p.id === selectedProduct.id) {
              return { ...p, rating: parseFloat(responseData.avg_rating) };
            }
            return p;
          });
          setProducts(updatedProducts);
          
          // Update selected product rating view
          setSelectedProduct({ ...selectedProduct, rating: parseFloat(responseData.avg_rating) });

          setNewReview({ reviewer_name: "", rating: "5", comment: "" });
          alert("Review posted successfully!");
        } else {
          const err = await res.json();
          alert("Failed to post review: " + err.error);
        }
      } catch (error) {
        console.error("Error posting review:", error);
      }
    } else {
      // Offline local storage operation
      const allLocalReviews = JSON.parse(localStorage.getItem("local_reviews") || "[]");
      const createdReview = {
        id: Date.now(),
        product_id: selectedProduct.id,
        reviewer_name: newReview.reviewer_name,
        rating: parseInt(newReview.rating),
        comment: newReview.comment,
        created_at: new Date().toISOString()
      };

      const updatedReviews = [createdReview, ...allLocalReviews];
      localStorage.setItem("local_reviews", JSON.stringify(updatedReviews));

      // Recalculate average rating locally
      const productReviews = updatedReviews.filter(r => r.product_id === selectedProduct.id);
      const avg = parseFloat(productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(2);

      const updatedProducts = products.map(p => {
        if (p.id === selectedProduct.id) {
          return { ...p, rating: parseFloat(avg) };
        }
        return p;
      });
      
      setProducts(updatedProducts);
      localStorage.setItem("local_products", JSON.stringify(updatedProducts));
      setSelectedProduct({ ...selectedProduct, rating: parseFloat(avg) });
      
      setReviews(productReviews.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
      setNewReview({ reviewer_name: "", rating: "5", comment: "" });
      alert("Review posted successfully (Local Mock Mode)!");
    }
  };

  // Helper badge classification
  const getCategoryBadgeClass = (categorySlug) => {
    switch (categorySlug) {
      case "audio-gear": return "badge-audio";
      case "wearables": return "badge-wearables";
      case "smart-home": return "badge-smart-home";
      case "ergonomics": return "badge-ergonomics";
      default: return "badge-fallback";
    }
  };

  const getStockStatusClass = (stock) => {
    if (stock <= 0) return styles.outOfStock;
    if (stock <= 20) return styles.lowStock;
    return styles.inStock;
  };

  return (
    <div className={styles.container}>
      {/* 1. Header Area */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <h1 className={styles.title}>Nexus Gear</h1>
          <p className={styles.subtitle}>
            Explore a premium collection of minimalist gadgets and high-performance developer workspace equipment.
          </p>
        </div>

        {/* Dynamic Database Connection Indicator Banner */}
        <div className={`${styles.statusBanner} ${backendStatus === "online" ? styles.statusOnline : styles.statusOffline}`}>
          <span className={styles.dot}></span>
          <span>
            {backendStatus === "online" 
              ? "🟢 Connected to Node.js & MySQL (Syncing Live)" 
              : backendStatus === "checking"
                ? "🟡 Connecting to Backend..."
                : "⚡ Node.js Offline (Running in Standalone Mock Mode - State Saved Locally)"
            }
          </span>
          {backendStatus === "offline" && (
            <button 
              onClick={checkBackendAndLoadData} 
              style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "4px", padding: "0.2rem 0.5rem", color: "#fff", cursor: "pointer", fontSize: "0.75rem", marginLeft: "10px" }}
            >
              Retry Connection
            </button>
          )}
        </div>
      </header>

      {/* 2. Top Navigation Tabs */}
      <div className={styles.toolbar}>
        <nav className={styles.navigation}>
          <button 
            className={`${styles.tabButton} ${activeTab === "store" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("store")}
          >
            Product Catalog
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === "admin" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("admin")}
          >
            Inventory Management
          </button>
        </nav>

        {/* 3. Catalog Specific Search & Filter Pills */}
        {activeTab === "store" && (
          <div className={styles.controls}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input 
                type="text" 
                className={styles.searchInput}
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className={styles.filterPills}>
              <button 
                className={`${styles.pill} ${selectedCategory === "all" ? styles.activePill : ""}`}
                onClick={() => setSelectedCategory("all")}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button 
                  key={cat.id}
                  className={`${styles.pill} ${selectedCategory === cat.slug ? styles.activePill : ""}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. Content Panel */}
      {loading && products.length === 0 ? (
        <div className={styles.loadingBox}>
          <div className={styles.loadingSpinner}></div>
          <p>Loading items. Setting up connections...</p>
        </div>
      ) : activeTab === "store" ? (
        /* Catalog Page View */
        displayedProducts.length === 0 ? (
          <div className={styles.emptyBox}>
            <p style={{ fontSize: "1.2rem", fontWeight: 600 }}>No products matched your search.</p>
            <p style={{ color: "var(--text-secondary)" }}>Try altering your search keywords or category filters.</p>
          </div>
        ) : (
          <div className={`${styles.grid} animate-slide-up`}>
            {displayedProducts.map((product) => (
              <div 
                key={product.id} 
                className={`${styles.card} glassmorphism`}
                onClick={() => handleProductClick(product)}
              >
                <div className={styles.imageWrapper}>
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className={styles.cardImage} 
                    loading="lazy"
                    width="100%"
                    height="100%"
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardMeta}>
                    <span className={`badge ${getCategoryBadgeClass(
                      categories.find(c => c.id === product.category_id)?.slug
                    )}`}>
                      {product.category_name || categories.find(c => c.id === product.category_id)?.name || "Gadget"}
                    </span>
                    <span className={styles.rating}>★ {parseFloat(product.rating || 0).toFixed(1)}</span>
                  </div>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.price}>${parseFloat(product.price).toFixed(2)}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--accent-cyan)", fontWeight: 600 }}>
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Admin Inventory Panel View */
        <div className={`${styles.dashboardContainer} animate-slide-up`}>
          {/* Add Product Sidebar Form */}
          <div className={`${styles.adminCard} glassmorphism`}>
            <h3 className={styles.adminTitle}>Add New Device</h3>
            <form onSubmit={handleCreateProductSubmit} className={styles.reviewForm} style={{ padding: 0, border: "none", background: "none" }}>
              <div className={styles.formGroup}>
                <label>Device Name *</label>
                <input 
                  type="text" 
                  className={styles.formInput}
                  placeholder="e.g. AeroBuds Pro"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Category *</label>
                <select 
                  className={styles.formSelect}
                  value={newProduct.category_id}
                  onChange={(e) => setNewProduct({ ...newProduct, category_id: e.target.value })}
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Price ($) *</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    className={styles.formInput}
                    placeholder="99.99"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Stock Count</label>
                  <input 
                    type="number" 
                    min="0"
                    className={styles.formInput}
                    placeholder="10"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Image URL</label>
                <input 
                  type="url" 
                  className={styles.formInput}
                  placeholder="https://images.unsplash.com/..."
                  value={newProduct.image_url}
                  onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea 
                  rows="3"
                  className={styles.formTextarea}
                  placeholder="Describe technical specs, features..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                Register Product
              </button>
            </form>
          </div>

          {/* Product Inventory Table List */}
          <div className={`${styles.tableWrapper} glassmorphism`}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className={styles.tableRow}>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>
                      <span className={`badge ${getCategoryBadgeClass(
                        categories.find(c => c.id === product.category_id)?.slug
                      )}`} style={{ fontSize: "0.7rem", padding: "0.15rem 0.5rem" }}>
                        {product.category_name || categories.find(c => c.id === product.category_id)?.name || "Gadget"}
                      </span>
                    </td>
                    <td>${parseFloat(product.price).toFixed(2)}</td>
                    <td className={getStockStatusClass(product.stock)}>
                      {product.stock} units
                    </td>
                    <td>★ {parseFloat(product.rating || 0).toFixed(1)}</td>
                    <td style={{ textAlign: "right" }}>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. Product Details and Reviews Modal overlay */}
      {selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setSelectedProduct(null)}>
          <div 
            className={`${styles.modalContent} glassmorphism animate-fade-in`} 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button className={styles.closeButton} onClick={() => setSelectedProduct(null)}>
              ✕
            </button>

            {/* Product Hero Info */}
            <div className={styles.modalHero}>
              <div className={styles.modalImageWrapper}>
                <img 
                  src={selectedProduct.image_url} 
                  alt={selectedProduct.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div className={styles.modalDetails}>
                <span className={`badge ${getCategoryBadgeClass(
                  categories.find(c => c.id === selectedProduct.category_id)?.slug
                )}`} style={{ width: "fit-content" }}>
                  {selectedProduct.category_name || categories.find(c => c.id === selectedProduct.category_id)?.name}
                </span>
                <h2 style={{ fontSize: "2rem" }}>{selectedProduct.name}</h2>
                <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", fontSize: "1.1rem" }}>
                  <span style={{ color: "var(--accent-amber)", fontWeight: 700 }}>
                    ★ {parseFloat(selectedProduct.rating || 0).toFixed(1)} Rating
                  </span>
                  <span className={getStockStatusClass(selectedProduct.stock) + " " + styles.stockStatus}>
                    ● {selectedProduct.stock > 0 ? `${selectedProduct.stock} Available` : "Out of stock"}
                  </span>
                </div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, margin: "0.5rem 0" }}>
                  ${parseFloat(selectedProduct.price).toFixed(2)}
                </div>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.6, fontSize: "0.95rem" }}>
                  {selectedProduct.description}
                </p>
              </div>
            </div>

            {/* Reviews list and Submission section */}
            <div className={styles.reviewsSection}>
              <h3 className={styles.reviewsTitle}>
                <span>Customer Reviews</span>
                <span style={{ fontSize: "1rem", color: "var(--text-muted)", fontWeight: "normal" }}>
                  {reviews.length} reviews posted
                </span>
              </h3>

              <div className={styles.reviewsGrid}>
                {reviews.length === 0 ? (
                  <p style={{ color: "var(--text-muted)", fontStyle: "italic", textAlign: "center", padding: "1rem" }}>
                    No reviews yet. Be the first to share your experience!
                  </p>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className={styles.reviewCard}>
                      <div className={styles.reviewHeader}>
                        <span className={styles.reviewerName}>{r.reviewer_name}</span>
                        <div style={{ display: "flex", gap: "0.25rem", color: "var(--accent-amber)" }}>
                          {"★".repeat(r.rating)}
                          {"☆".repeat(5 - r.rating)}
                        </div>
                      </div>
                      <p className={styles.reviewComment}>{r.comment}</p>
                      <span className={styles.reviewDate}>
                        {new Date(r.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Review Input Form */}
              <div className={styles.reviewForm}>
                <h4 className={styles.formTitle}>Write a Review</h4>
                <form onSubmit={handleReviewSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Your Name *</label>
                      <input 
                        type="text" 
                        className={styles.formInput}
                        placeholder="John Doe"
                        value={newReview.reviewer_name}
                        onChange={(e) => setNewReview({ ...newReview, reviewer_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Rating *</label>
                      <select 
                        className={styles.formSelect}
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      >
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formGroup} style={{ marginTop: "1rem" }}>
                    <label>Review Comment *</label>
                    <textarea 
                      rows="3"
                      className={styles.formTextarea}
                      placeholder="Share your thoughts about this gadget..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      required
                    />
                  </div>

                  <button type="submit" className={styles.submitBtn} style={{ marginTop: "1rem", width: "100%" }}>
                    Submit Review
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
