import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Welcome from './components/Welcome';
import Login from './pages/Login';
import Layout from './components/Layout';
import Events from './components/Events';
import AddUser from './components/AddUser';
import Users from './components/Users';
import AddEvent from './components/AddEvent';
import MyBookings from './components/MyBookings';
import { ToastContainer } from 'react-toastify';

const user = JSON.parse(localStorage.getItem('user')) || null; // Replace with actual authentication logic

const ProtectedRoute = () => {

  return  <Layout><Outlet /></Layout>;
  //  return user ? <Layout><Outlet /></Layout> : <Navigate to="/login" />;
};

const PublicRoute = () => {

    return user ? <Navigate to="/" /> : <Outlet />;
};

function App() {
  return (
    <>
    <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
/>
    <Routes>
      <Route element={<PublicRoute />}>
         <Route path="/login" element={<Login />} />
       {/* <Route path="/signup" element={<Signup />} /> */}
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/events" element={<Events />} />
        <Route path="/add/user" element={<AddUser />} />
         <Route path="/users" element={<Users />} />
          <Route path="/add/event" element={<AddEvent />} />
          <Route path="/mybookings" element={<MyBookings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </>
  );
}

export default App;
