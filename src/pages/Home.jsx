import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { ShoppingCart, Heart, Search } from "lucide-react";

import { Link } from "react-router";
import Img from "../img/01 1.png";
import Img1 from "../img/71BQ6P4remL._AC_UF894,1000_QL80_.jpg";
import Img2 from "../img/pngtree-green-leafy-tropical-potted-plant-studio-shot-png-image_16952335.webp";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    title: "LET'S MAKE A BETTER PLANET",
    desc: "We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!",
    img: Img,
  },
  {
    title: "SECOND SLIDE TITLE",
    desc: "We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!",
    img: Img1,
  },
  {
    title: "THIRD SLIDE TITLE",
    desc: "We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!",
    img: Img2,
  },
];

const categories = [
  { name: "House Plants", count: 33 },
  { name: "Potter Plants", count: 12 },
  { name: "Seeds", count: 65 },
  { name: "Small Plants", count: 39 },
  { name: "Big Plants", count: 23 },
  { name: "Succulents", count: 17 },
  { name: "Trerariums", count: 19 },
  { name: "Gardening", count: 13 },
  { name: "Accessories", count: 18 },
];

const sizes = [
  { name: "Small", count: 119 },
  { name: "Medium", count: 86 },
  { name: "Large", count: 78 },
];

const allProducts = [
  { id: 1, name: "Barberton ", price: 119, img: "../img/image 1.png", category: "all" },
  { id: 2, name: "Angel Wing Begonia", price: 169, img: "../img/product-21-320x320 1.png", category: "new" },
  { id: 3, name: "African Violet", price: 199, oldPrice: 229, discount: "", img: "../img/image 2.png", category: "sale" },
  { id: 4, name: "Beach Spider Lily", price: 129, img: "../img/01 3.png", category: "all" },
  { id: 5, name: "Blushing Bromeliad", price: 139, img: "../img/image 7.png", category: "new" },
  { id: 6, name: "Aluminum Plant", price: 179, img: "../img/image 8.png", category: "sale" },
];

const tabs = [
  { key: "all", label: "All Plants" },
  { key: "new", label: "New Arrivals" },
  { key: "sale", label: "Sale" },
];
const blogPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80',
    date: 'September 12',
    readTime: 'Read in 6 minutes',
    title: 'Cactus & Succulent Care Tips',
    description: 'Cacti are succulents are easy care plants for any home or patio.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
    date: 'September 13',
    readTime: 'Read in 2 minutes',
    title: 'Top 10 Succulents for Your Home',
    description: 'Best in hanging baskets. Prefers medium to high light.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80',
    date: 'September 15',
    readTime: 'Read in 3 minutes',
    title: 'Cacti & Succulent Care Tips',
    description: 'Cacti and succulents thrive in containers and because most are..',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80',
    date: 'September 15',
    readTime: 'Read in 2 minutes',
    title: 'Best Houseplants Room By Room',
    description: 'The benefits of houseplants are endless. In addition to..',
  },
];
function Sidebar() {
  const [activeCategory, setActiveCategory] = useState("House Plants");
  const [activeSize, setActiveSize] = useState(null);
  const [minPrice, setMinPrice] = useState(39);
  const [maxPrice, setMaxPrice] = useState(1230);

  const MIN = 0;
  const MAX = 1500;

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxPrice - 10);
    setMinPrice(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minPrice + 10);
    setMaxPrice(value);
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 w-72 shrink-0">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Categories</h3>
      <ul className="space-y-4">
        {categories.map((cat) => (
          <li
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`flex justify-between items-center cursor-pointer text-sm transition-colors ${
              activeCategory === cat.name
                ? "text-green-600 font-semibold"
                : "text-gray-600 hover:text-green-600"
            }`}
          >
            <span>{cat.name}</span>
            <span className={activeCategory === cat.name ? "text-green-600" : "text-gray-400"}>
              ({cat.count})
            </span>
          </li>
        ))}
      </ul>

      <h3 className="text-lg font-bold text-gray-800 mt-8 mb-4">Price Range</h3>

      <input type="range" className="w-[200px]" />

      <p className="text-sm text-gray-600 mb-4">
        Price: <span className="text-green-600 font-medium">${minPrice}</span> –{" "}
        <span className="text-green-600 font-medium">${maxPrice}</span>
      </p>

      <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-md transition">
        Filter
      </button>

      <h3 className="text-lg font-bold text-gray-800 mt-8 mb-4">Size</h3>
      <ul className="space-y-4">
        {sizes.map((s) => (
          <li
            key={s.name}
            onClick={() => setActiveSize(s.name)}
            className={`flex justify-between items-center cursor-pointer text-sm transition-colors ${
              activeSize === s.name
                ? "text-green-600 font-semibold"
                : "text-gray-600 hover:text-green-600"
            }`}
          >
            <span>{s.name}</span>
            <span className={activeSize === s.name ? "text-green-600" : "text-gray-400"}>
              ({s.count})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="group relative">
      <div className="relative bg-gray-100 rounded-lg overflow-hidden">
        {product.discount && (
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded z-10">
            {product.discount}
          </span>
        )}

        <img
          src={product.img}
          className="w-full h-64 object-contain p-6"
        />




        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
   <Link to="/contact">
  <IconButton icon={<ShoppingCart size={18} />} />
</Link>

<Link to="/">
  <IconButton icon={<Heart size={18} />} />
</Link>

<Link to="/about">
  <IconButton icon={<Search size={18} />} />
</Link>
        </div>
      </div>




      <div className="mt-3">
        <h3 className="text-gray-800 font-medium">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-green-600 font-semibold">${product.price}</span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function IconButton({ icon }) {
  return (
    <button className="bg-white shadow-md rounded-full w-9 h-9 flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors">
      {icon}
    </button>
  );
}

const Home = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeTab);

  return (
    <div>
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true, el: ".custom-pagination" }}
        loop={true}
        autoplay={{ delay: 4000 }}
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="flex items-center justify-around bg-gray-50 rounded-lg px-16 py-10">
              <div className="max-w-md">
                <span className="text-green-600 font-semibold text-sm tracking-wide">
                  WELCOME TO GREENSHOP
                </span>
                <h1 className="text-5xl font-extrabold text-gray-800 mt-3 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-gray-500 mt-4">{slide.desc}</p>
                <button className="mt-6 bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-md transition">
                  SHOP NOW
                </button>
              </div>
              <img src={slide.img} className="max-w-sm object-contain" alt={slide.title} />
            </div>
          </SwiperSlide>
        ))}
        <div className="custom-pagination flex justify-center gap-2 mt-4"></div>
      </Swiper>

      <div className="flex gap-8 p-6">
        <Sidebar />

        <div className="flex-1">
          <div className="flex items-center justify-between border-b border-gray-200 mb-6">
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-3 text-sm font-medium relative transition-colors ${
                    activeTab === tab.key
                      ? "text-green-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-green-600" />
                  )}
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-500 pb-3">
              Short by: <span className="text-gray-700 font-medium">Default sorting ⌄</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-8 bg-white font-sans text-gray-700">
      <div className="flex gap-6 mb-16">
        <div className="flex-1 bg-gray-50 p-8 rounded-lg flex items-center justify-between">
          <img 
            src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&q=80" 
            alt="Plant" 
            className="w-40 h-40 object-cover rounded-md"
          />
          <div className="text-right max-w-xs">
            <h2 className="text-xl font-bold uppercase text-gray-800 tracking-wide mb-2">
              Summer Cactus & Succulents
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 px-4 rounded-md inline-flex items-center gap-1 transition-colors">
              Find More &rarr;
            </button>
          </div>
        </div>

        <div className="flex-1 bg-gray-50 p-8 rounded-lg flex items-center justify-between">
          <img 
            src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=300&q=80" 
            alt="Plant" 
            className="w-40 h-40 object-cover rounded-md"
          />
          <div className="text-right max-w-xs">
            <h2 className="text-xl font-bold uppercase text-gray-800 tracking-wide mb-2">
              Styling Trends & Much More
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 px-4 rounded-md inline-flex items-center gap-1 transition-colors">
              Find More &rarr;
            </button>
          </div>
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Blog Posts</h2>
        <p className="text-sm text-gray-500">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      <div className="flex gap-6">
        {blogPosts.map((post) => (
          <div key={post.id} className="flex-1 bg-gray-50 rounded-lg overflow-hidden flex flex-col">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-5 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs text-emerald-600 font-semibold mb-2">
                  {post.date} <span className="text-gray-400 font-normal">| {post.readTime}</span>
                </p>
                <h3 className="text-lg font-bold text-gray-800 leading-snug mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {post.description}
                </p>
              </div>
              <a 
                href="#read-more" 
                className="text-sm font-semibold text-gray-700 hover:text-emerald-600 inline-flex items-center gap-1 transition-colors"
              >
                Read More &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Home;