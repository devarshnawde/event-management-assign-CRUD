import { useEffect, useState } from "react";
import axiosInstance from "../config/api";
// import { ToastContainer, toast } from 'react-toastify';
const MyBookings = () => {

    const user = JSON.parse(localStorage.getItem('user')) || null; // Replace with actual authentication logic

    const[myBookings, setMyBookings] = useState([]);
    useEffect(() => {
        // You can add logic here to fetch and display users if needed
        const fetchMyBookings = async () => {
            // Fetch users from API
            axiosInstance.get(`/event/mybookings/${user._id}`)
                .then(response => {
                    console.log('My Bookings data:', response.data);
                    setMyBookings(response.data);
                    
                })
                .catch(error => {
                    console.error('Error fetching users:', error);
                });
        }
        fetchMyBookings();
    }, []);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">My Bookings Page</h1>
            <p>This is the My Bookings page content.</p>

            { myBookings.length === 0 ? (
                <p className="text-gray-600 mt-4">You have no bookings yet.</p>
            ) : (
                <ul className="space-y-4 mt-6">
                {myBookings.map(booking => (
                    <li key={booking.id} className="p-4 border border-gray-200 rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800">Event: {booking?.eventId?.title}</h2>
                         <p className="text-gray-600">Description: {booking?.eventId?.description}</p>
                        <p className="text-gray-600">Booking Date: {booking?.eventId?.date}</p>
                        <p className="text-gray-600">Seats Booked: {booking?.eventId?.bookedSeats} / {booking?.eventId?.totalSeats}</p>
                        <p className="text-gray-600">Location: {booking?.eventId?.location}</p>
                    </li>
                ))}
            </ul>
            )}
            
        </div>
    )
}
export default MyBookings;