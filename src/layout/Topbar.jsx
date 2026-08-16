import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { pageTitles } from "../config/navigation";
import { ChevronDown, ChevronUp, LogOut, Menu, Settings, User } from "lucide-react";
import { useState } from "react";



const Topbar = ({showSidebar, setShowSidebar}) => {

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || 'Dashboard'

  return (
    <div className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">

      {/* Page Title  */}
      <div className="flex items-center gap-4">
        <Menu onClick={()=>setShowSidebar(!showSidebar)} />
        <h1 className="text-xl font-light text-gray-900">
          {pageTitle}
        </h1>
      </div>

      {/* Profile */}
      <div className="relative">
        <button onClick={()=> setIsOpen(!isOpen)} className="flex items-center justify-center gap-4 cursor-pointer transition">
          {/* letter */}
          <div className="w-9 h-9 bg-primary-dark/80 text-white rounded-full flex items-center justify-center">
            AU
          </div>

          {/* text */}
          <span className="text-sm text-gray-600 font-light">Admin User</span>

          {/* icon */}
          <span  className="text-gray-600">
            {isOpen ? <ChevronUp size={20}/> : <ChevronDown size={20} />}
          </span>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute right-0 top-14 w-74 overflow-hidden rounded-xl  border border-slate-200 bg-white p-2 shadow-xl">
            {/* admin flex box */}
            <div className="flex items-center px-3 py-4 gap-2 border-b border-gray-200">
              <div className="w-12 h-12 bg-primary-dark/80 rounded-full text-white flex items-center justify-center shrink-0">
                AU
              </div>
              <div className="">
                <p className="text-sm text-text-primary font-medium">Admin User</p>
                <p className="text-xs text-gray-500">admin@gmail.com</p>
              </div>
            </div>

            {/* menu content */}
            <div className="border-b border-gray-200 space-y-2 py-2">
              {/* profile */}
              <button onClick={() => { setIsOpen(false);  navigate("/profile")}} className="w-full flex items-center gap-4 px-3 py-1.5 rounded hover:bg-gray-50 cursor-pointer">
                <User size={18}/>
                <span className="text-sm text-text-primary font-light">Profile</span>
              </button>

              {/* setting */}
              <button onClick={() => { setIsOpen(false);  navigate("/settings")}} className="w-full flex items-center gap-4 px-3 py-1.5 rounded hover:bg-gray-50 cursor-pointer">
                <Settings size={18} />
                <span className="text-sm text-text-primary font-light">Settings</span>
              </button>

            </div>

            {/* logout button */}
            <div className="py-2">
              <button onClick={() => { alert("Logout comming");  setIsOpen(false)}} className="w-full flex items-center gap-4 px-3 py-1.5 rounded hover:bg-rose-50 cursor-pointer">
                <LogOut size={18} />
                <span className="text-md text-text-primary font-light">Logout</span>
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  )
}
export default Topbar;
