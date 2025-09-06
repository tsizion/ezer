import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const MainLayout = () => {
  const location = useLocation();

  const hideLayout = ["/login", "/signup"];
  const shouldShowLayout = !hideLayout.includes(location.pathname);

  return (
    <>
    <div className="">

      {shouldShowLayout && <NavBar />}
      <main className="">
        <Outlet /> {/* 👈 THIS renders the child pages */}
      </main>
      {shouldShowLayout && <Footer />}
    </div>
    </>
  );
};

export default MainLayout;
