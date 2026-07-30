import React, { useState } from "react";
import { Search, Minus, Plus, Heart, Mail } from "lucide-react";
import Thumb1 from "../img/image 11.png";
import Thumb2 from "../img/product-20-320x320 1.png";
import Thumb4 from "../img/image 12.png";
import Thumb3 from "../img/product-20-320x320 2.png";

const images = [Thumb1, Thumb2, Thumb3, Thumb4];
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


import Img1 from "../img/Group 42.png";
import Img2 from "../img/Group 42.png";
import Img3 from "../img/Group 42.png";
import Img4 from "../img/Group 42.png";
import Img5 from "../img/Group 42.png";
import Img6 from "../img/Group 42.png";
import Img7 from "../img/Group 42.png";

const products = [
  { id: 1, name: "Beach Spider Lily", price: 129, img: Img1 },
  { id: 2, name: "Blushing Bromeliad", price: 139, img: Img2 },
  { id: 3, name: "Aluminum Plant", price: 179, img: Img3 },
  { id: 4, name: "Bird's Nest Fern", price: 99, img: Img4 },
  { id: 5, name: "Chinese Evergreen", price: 39, img: Img5 },
  { id: 6, name: "Chinese Evergreen", price: 39, img: Img6 },
  { id: 7, name: "Chinese Evergreen", price: 39, img: Img7 },
];

const tabs = [
  { key: "desc", label: "Product Description" },
  { key: "reviews", label: "Reviews (19)" },
];

const sizes = ["S", "M", "L", "XL"];

const About = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("desc");

  return (
    <div className="p-10">
      <p className="text-sm text-gray-500 mb-6">
        <span className="font-medium text-gray-800">Home</span> / Shop
      </p>

      <div className="flex gap-10">
        <div className="flex flex-col gap-3">
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-20 h-20 rounded-md overflow-hidden cursor-pointer border-2 transition-colors ${selectedImage === index ? "border-green-600" : "border-transparent"
                }`}
            >
              <img src={img} alt={`thumb-${index}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="relative bg-gray-50 rounded-lg w-[420px] h-[420px] flex items-center justify-center">
          <button className="absolute top-4 right-4 bg-white rounded-full w-9 h-9 flex items-center justify-center shadow">
            <Search size={16} />
          </button>
          <img
            src={images[selectedImage]}
            alt=""
            className="w-[400px]"
          />
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800">Barberton Daisy</h1>

          <div className="flex items-center justify-between mt-2">
            <span className="text-green-600 text-2xl font-semibold">$119.00</span>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <span className="text-yellow-400">★★★★</span>
              <span className="text-gray-300">★</span>
              <span>19 Customer Review</span>
            </div>
          </div>

          <h3 className="font-semibold text-gray-800 mt-6">Short Description:</h3>
          <p className="text-gray-500 text-sm mt-2 leading-relaxed max-w-md">
            The ceramic cylinder planters come with a wooden stand to help elevate your plants off
            the ground. The ceramic cylinder planters come with a wooden stand to help elevate
            your plants off the ground.
          </p>

          <h3 className="font-semibold text-gray-800 mt-6 mb-3">Size:</h3>
          <div className="flex gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm font-medium transition-colors ${selectedSize === size
                    ? "border-green-600 text-green-600"
                    : "border-gray-300 text-gray-500 hover:border-green-600 hover:text-green-600"
                  }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
              >
                <Minus size={14} />
              </button>
              <span className="w-4 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
              >
                <Plus size={14} />
              </button>
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-md transition">
              BUY NOW
            </button>
            <button className="border border-green-600 text-green-600 hover:bg-green-50 font-medium px-6 py-2.5 rounded-md transition">
              ADD TO CART
            </button>
            <button className="w-10 h-10 rounded-md border border-gray-300 flex items-center justify-center hover:border-green-600 hover:text-green-600">
              <Heart size={16} />
            </button>
          </div>

          <div className="mt-8 space-y-2 text-sm">
            <p className="text-gray-400">
              SKU: <span className="text-gray-600">1995751877966</span>
            </p>
            <p className="text-gray-400">
              Categories: <span className="text-gray-600">Potter Plants</span>
            </p>
            <p className="text-gray-400">
              Tags: <span className="text-gray-600">Home, Garden, Plants</span>
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-gray-800 font-medium text-sm">Share this products:</span>
              <span className="text-gray-500 cursor-pointer">f</span>
              <span className="text-gray-500 cursor-pointer">𝕏</span>
              <span className="text-gray-500 cursor-pointer">in</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-10">
        <div className="flex gap-8 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-base font-medium relative transition-colors ${activeTab === tab.key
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
        <div className="mt-6 text-gray-500 text-sm leading-relaxed">
          {activeTab === "desc" ? (
            <div className="space-y-4">
              <p>
                The ceramic cylinder planters come with a wooden stand to help elevate your
                plants off the ground. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <p>
                Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat sem, quis
                fermentum turpis eros eget velit. Donec ac tempus ante.
              </p>
              <div>
                <h3 className="font-semibold text-gray-800">Living Room:</h3>
                <p>
                  The ceramic cylinder planters come with a wooden stand to help elevate your
                  plants off the ground.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Dining Room:</h3>
                <p>
                  The benefits of houseplants are endless. They can help improve your mood,
                  reduce stress and provide better sleep.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Office:</h3>
                <p>
                  The ceramic cylinder planters come with a wooden stand to help elevate your
                  plants off the ground.
                </p>
              </div>
            </div>
          ) : (
            <p>The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br></br> <br></br>  Nam fringilla augue nec est tristique auctor. Donec non est at libero vulputate rutrum. Morbi ornare lectus quis justo gravida semper. Nulla tellus mi, vulputate adipiscing cursus eu, suscipit id nulla. Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat sem, quis fermentum turpis eros eget velit. Donec ac tempus ante. Fusce ultricies massa massa. Fusce aliquam, purus eget sagittis vulputate, sapien libero hendrerit est, sed commodo augue nisi non neque. <br></br> <br></br> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempor, lorem et placerat vestibulum, metus nisi posuere nisl, in accumsan elit odio quis mi. Cras neque metus, consequat et blandit et, luctus a nunc. Etiam gravida vehicula tellus, in imperdiet ligula euismod eget.<br></br> <br></br> The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. .</p>
          )}
        </div>
      </div>
      <div className="p-10">
        <h2 className="text-green-600 font-semibold text-lg border-b border-gray-100 pb-4 mb-6">
          Releted Products
        </h2>

        <Swiper
          modules={[Pagination]}
          slidesPerView={5}
          spaceBetween={24}
          pagination={{ clickable: true }}
          className="related-swiper"
        >
          {products.map((p) => (
            <SwiperSlide key={p.id}>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <img src={p.img} alt={p.name} className="w-full h-56 object-contain p-6" />
              </div>
              <h3 className="text-gray-800 font-medium mt-3">{p.name}</h3>
              <p className="text-green-600 font-semibold">${p.price}.00</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default About;