// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/ProtectedRoute';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import TripDetails from './pages/TripDetails';
// import Checkout from './pages/Checkout';
// import BookingConfirmation from './pages/BookingConfirmation';
// import MyBookings from './pages/MyBookings';
// import Profile from './pages/Profile';
// import AdminPanel from './pages/AdminPanel';
// import AddTrip from './pages/AddTrip';
// import ManageTrips from './pages/ManageTrips';
// import './App.css';
// import Footer from './components/Footer';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
//           <Navbar />
//           <main className="main-content">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route path="/trip/:id" element={
//                 <ProtectedRoute>
//                   <TripDetails />
//                 </ProtectedRoute>
//               } />
//               <Route path="/checkout" element={
//                 <ProtectedRoute>
//                   <Checkout />
//                 </ProtectedRoute>
//               } />
//               <Route path="/booking-confirmation" element={
//                 <ProtectedRoute>
//                   <BookingConfirmation />
//                 </ProtectedRoute>
//               } />
//               <Route path="/my-bookings" element={
//                 <ProtectedRoute>
//                   <MyBookings />
//                 </ProtectedRoute>
//               } />
//               <Route path="/profile" element={
//                 <ProtectedRoute>
//                   <Profile />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin" element={
//                 <ProtectedRoute adminOnly={true}>
//                   <AdminPanel />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin/add-trip" element={
//                 <ProtectedRoute adminOnly={true}>
//                   <AddTrip />
//                 </ProtectedRoute>
//               } />
//               <Route path="/admin/manage-trips" element={
//                 <ProtectedRoute adminOnly={true}>
//                   <ManageTrips />
//                 </ProtectedRoute>
//               } />
//             </Routes>
//           </main>
//          <div className="App"> <Footer/></div>
//         </div>
        
//       </Router>
      
//     </AuthProvider>
//   );
// }

// export default App;







import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TripDetails from './pages/TripDetails';
import Checkout from './pages/Checkout';
import BookingConfirmation from './pages/BookingConfirmation';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import AddTrip from './pages/AddTrip';
import ManageTrips from './pages/ManageTrips';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/trip/:id" element={
                <ProtectedRoute>
                  <TripDetails />
                </ProtectedRoute>
              } />
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } />
              <Route path="/booking-confirmation" element={
                <ProtectedRoute>
                  <BookingConfirmation />
                </ProtectedRoute>
              } />
              <Route path="/my-bookings" element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute adminOnly={true}>
                  <AdminPanel />
                </ProtectedRoute>
              } />
              <Route path="/admin/add-trip" element={
                <ProtectedRoute adminOnly={true}>
                  <AddTrip />
                </ProtectedRoute>
              } />
              <Route path="/admin/manage-trips" element={
                <ProtectedRoute adminOnly={true}>
                  <ManageTrips />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


















