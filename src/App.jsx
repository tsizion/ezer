import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Services from "./components/Services";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Testimonials from "./components/Testimonials";
import TopDestinations from "./components/TopDestinations";
import DisplayColleges from "./components/DisplayColleges";
import Hero from "./components/hero";

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout routes */}
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
                <Testimonials />
                <TopDestinations />
                <DisplayColleges />
              </>
            }
          />
        </Route>

        {/* Routes without layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
