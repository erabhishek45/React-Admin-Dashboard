import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";
import { useState } from "react";



const MainLayout = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  return(

  <div className="min-h-screen bg-bg">

    {/* Mobile Overlay */}
          {showSidebar && (
            <div
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
              onClick={() => setShowSidebar(false)}
            />
          )}
      {/* Sidebar */}
      <Sidebar
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      {/*  main area*/}
      <div className="md:ml-64 min-h-screen">
        {/* Topbar */}
        <Topbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
  </div >
  )
}
export default MainLayout;
