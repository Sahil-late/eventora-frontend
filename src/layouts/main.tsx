import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#f6f4ff]">
      <Navbar />
      <main className="w-full flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default Main;
