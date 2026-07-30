import { NavLink } from 'react-router';
import { Search, ShoppingCart, LogIn } from 'lucide-react';
import photo4 from "../img/Logo.png"
import { Link } from "react-router";

const lists = [
    {
        to: '/',
        title: 'Home'
    },
    {
        to: '/about',
        title: 'About',
    },
    {
        to: '/contact',
        title: 'Contact',
    },
    {
        to: '/service',
        title: 'Service',
    }

]
const Header = () => {
    return (
        <>
         <header className="flex items-center justify-between border-b border-gray-200 px-12 py-4 font-sans">
      <div className="flex items-center gap-2 text-2xl font-bold text-emerald-600">
       <div>
        <img src={photo4} alt="" />
       </div>
      </div>

      <nav className="flex gap-8 text-gray-700 font-medium">
        <a href="#" className="border-b-2 border-emerald-500 pb-1 text-gray-900 font-bold">
          Home
        </a>
        <a href="#" className="hover:text-emerald-600">Shop</a>
        <a href="#" className="hover:text-emerald-600">Plant Care</a>
        <a href="#" className="hover:text-emerald-600">Blogs</a>
      </nav>

      <div className="flex items-center gap-6">
        <button className="text-gray-700 hover:text-emerald-600">
          <Search size={20} />
        </button>

        <div className="relative cursor-pointer text-gray-700 hover:text-emerald-600">
          <ShoppingCart size={20} />
         
        </div>

       <Link
  to="/"
  className="flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700"
>
  <LogIn size={18} />
  Login
</Link>
      </div>
    </header>  
        </>
    );
}

export default Header;
