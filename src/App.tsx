import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BookingPage from "./pages/BookingCar";
import CarDetails from "./pages/CarDetails";

import Dashboard from "./pages/admin/Dashboard";
import Bookings from "./pages/admin/Bookings";
import Users from "./pages/admin/Users";
import AdminCars from "./pages/admin/Cars";
import Fleet from "./pages/admin/Fleet";

import PublicLayout from "./layouts/PublicLayout";
import AdminNavbar from "./pages/admin/AdminNavbar";
import AdminGuard from "./components/AdminGuard";
import GuestGuard from "./components/GuestGuard";

const App = () => {
  return (
    <Routes>
      {/* Public pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/car-details/:id" element={<CarDetails />} />
        <Route
          path="/login"
          element={
            <GuestGuard>
              <Login />
            </GuestGuard>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestGuard>
              <Signup />
            </GuestGuard>
          }
        />
      </Route>

      {/* Admin pages */}
      <Route
        path="/admin"
        element={
          <AdminGuard>
            <AdminNavbar />
          </AdminGuard>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="cars" element={<AdminCars />} />
        <Route path="fleet" element={<Fleet />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="users" element={<Users />} />
      </Route>
    </Routes>
  );
};

export default App;
