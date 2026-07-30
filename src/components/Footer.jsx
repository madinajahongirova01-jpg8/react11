import React from 'react'

import photo from "../img/image 16.png";
import photo1 from "../img/Снимок экрана 2026-07-29 084701.png";
import photo2 from "../img/Снимок экрана 2026-07-29 084719.png";
import photo3 from "../img/Снимок экрана 2026-07-29 084733.png";
const Footer = () => {
  return (
    <>
    <footer className="bg-gray-50 text-gray-700 font-sans">
      <div className="grid grid-cols-4 gap-8 px-12 py-8 border-b border-gray-200">
        <div>
          <img src={photo1} alt="" className="w-33 h-33 mb-3" />
          <h3 className="font-bold text-gray-800 text-lg mb-2">Garden Care</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We are an online plant shop offering a wide range of cheap and trendy plants.
          </p>
        </div>

        <div>
          <img src={photo2} alt="" className="w-33 h-33 mb-3" />
          <h3 className="font-bold text-gray-800 text-lg mb-2">Plant Renovation</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We are an online plant shop offering a wide range of cheap and trendy plants.
          </p>
        </div>

        <div>
          <img src={photo3} alt="" className="w-33 h-33 mb-3" />
          <h3 className="font-bold text-gray-800 text-lg mb-2">Watering Graden</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We are an online plant shop offering a wide range of cheap and trendy plants.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-gray-800 text-lg mb-3">Would you like to join newsletters?</h3>
          <div className="flex mb-3">
            <input
              type="email"
              placeholder="enter your email address..."
              className="px-3 py-2 text-sm border border-gray-300 rounded-l-md w-full focus:outline-none"
            />
            <button className="bg-emerald-600 text-white px-5 py-2 text-sm font-semibold rounded-r-md">
              Join
            </button>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            We usually post offers and challenges in newsletter. We're your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our (green)house to yours!
          </p>
        </div>
      </div>

      <div className="bg-emerald-50 px-12 py-6 flex items-center justify-between border-b border-gray-200">
        <img src="/path-to-greenshop-logo.png" alt="GREENSHOP" className="h-8" />
        
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span>📍</span>
          <span>70 West Buckingham Ave. Farmingdale, NY 11735</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span>✉️</span>
          <span>contact@greenshop.com</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span>📞</span>
          <span>+88 01911 717 490</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-8 px-12 py-8 text-xs">
        <div>
          <h4 className="font-bold text-gray-800 text-sm mb-3">My Account</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#">My Account</a></li>
            <li><a href="#">Our stores</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Career</a></li>
            <li><a href="#">Specials</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 text-sm mb-3">Help & Guide</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">How to Buy</a></li>
            <li><a href="#">Shipping & Delivery</a></li>
            <li><a href="#">Product Policy</a></li>
            <li><a href="#">How to Return</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 text-sm mb-3">Categories</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#">House Plants</a></li>
            <li><a href="#">Potter Plants</a></li>
            <li><a href="#">Seeds</a></li>
            <li><a href="#">Small Plants</a></li>
            <li><a href="#">Accessories</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 text-sm mb-3">Social Media</h4>
          <div className="flex gap-2 mb-6">
            <span className="p-2 border border-gray-300 rounded text-emerald-600 cursor-pointer">f</span>
            <span className="p-2 border border-gray-300 rounded text-emerald-600 cursor-pointer">ig</span>
            <span className="p-2 border border-gray-300 rounded text-emerald-600 cursor-pointer">tw</span>
            <span className="p-2 border border-gray-300 rounded text-emerald-600 cursor-pointer">in</span>
            <span className="p-2 border border-gray-300 rounded text-emerald-600 cursor-pointer">yt</span>
          </div>

          <h4 className="font-bold text-gray-800 text-sm mb-2">We accept</h4>
          <img src={photo} alt="" className="h-6"/>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer