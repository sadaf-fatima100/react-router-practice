import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import './RootLayout.css'

function RootLayout() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </>
  );
}

export default RootLayout;
