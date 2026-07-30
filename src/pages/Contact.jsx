import React, { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

import Img8 from "../img/01 1.png";
import Img9 from "../img/01 1.png";
import Img10 from "../img/01 1.png";

const Items = [
  { id: 1, name: "Barberton Daisy", sku: "1995751877966", price: 119, qty: 2, img: Img1 },
  { id: 2, name: "Blushing Bromeliad", sku: "19957518757065", price: 139, qty: 6, img: Img2 },
  { id: 3, name: "Aluminum Plant", sku: "1995751877786", price: 179, qty: 9, img: Img3 },
];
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
const SHIPPING = 16;

const Contact = () => {
  const [items, setItems] = useState(Items);
  const [coupon, setCoupon] = useState("");

  const increaseQty = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const decreaseQty = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + SHIPPING;

  return (
    <div className="p-10  gap-10">
      <div className="flex gap-30">
      <div className="flex-1">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] text-sm font-semibold text-gray-800 pb-4 border-b border-gray-200">
          <span>Products</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Total</span>
          <span></span>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] items-center py-4 border-b border-gray-100"
          >            <div className="flex items-center gap-4">
              <img src={item.img} alt={item.name} className="w-14 h-14 object-contain bg-gray-50 rounded" />
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400">SKU: {item.sku}</p>
              </div>
            </div>
            <span className="text-gray-700">${item.price.toFixed(2)}</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQty(item.id)}
                className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
              >
                <Minus size={12} />
              </button>
              <span className="w-4 text-center">{item.qty}</span>
              <button
                onClick={() => increaseQty(item.id)}
                className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
              >
                <Plus size={12} />
              </button>
            </div>
            <span className="text-green-600 font-semibold">
              ${(item.price * item.qty).toFixed(2)}
            </span>

            <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <div className="w-80 fle shrink-0">
        <h2 className="text-lg font-bold text-gray-800 pb-4 border-b border-gray-200">
          Cart Totals
        </h2>

        <p className="text-sm text-gray-700 mt-4 mb-2">Coupon Apply</p>
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Enter coupon code here..."
            className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-green-600"
          />
          <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 rounded-md">
            Apply
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-green-600 font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Coupon Discount</span>
            <span className="text-gray-800">(-) 00.00</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-gray-600">Shiping</span>
            <div className="text-right">
              <p className="text-gray-800">${SHIPPING.toFixed(2)}</p>
              <p className="text-green-600 text-xs cursor-pointer">View shipping charge</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
          <span className="font-bold text-gray-800">Total</span>
          <span className="text-green-600 font-bold text-lg">${total.toFixed(2)}</span>
        </div>

        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-md mt-6 transition">
          Proceed To Checkout
        </button>

        <p className="text-center text-green-600 text-sm mt-4 cursor-pointer hover:underline">
          Continue Shopping
        </p>
      </div>
      </div>
          <div className="p-10">
      <h2 className="text-green-600 font-semibold text-lg border-b border-gray-100 pb-4 mb-6">
        Releted Products
      </h2>
 
      <Swiper
        modules={[Pagination]}
        slidesPerView={5}
        slidesPerGroup={5}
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

export default Contact;