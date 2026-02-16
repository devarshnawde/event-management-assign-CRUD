import { useEffect, useState } from "react";
import axiosInstance from "../config/api";
import { toast } from "react-toastify";

 const Events = () => {

    const user = JSON.parse(localStorage.getItem('user')) || null; // Replace with actual authentication logic

    const [events, setEvents] = useState([]);
    const[myBookings, setMyBookings] = useState([]);
    console.log('Events state:', events);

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

    useEffect(() => {
        const fetchEvents = async () => {
            // Fetch events from API
            axiosInstance.get('/event/getall')
                .then(response => {
                    console.log('Events data:', response.data);
                    setEvents(response.data);
                })
                .catch(error => {
                    console.error('Error fetching events:', error);
                });
        }
        fetchEvents();
            fetchMyBookings();
    }, []);

     
     console.log('My Bookings state:', myBookings);
    // useEffect(() => {
    //     // You can add logic here to fetch and display users if needed
        
        
    // }, []);

    const handleBookEvent = async (eventId) => {

        const user = JSON.parse(localStorage.getItem('user')) || null;
        if (!user) {
            alert("Please log in to book an event.");
            return;
        }

        try {
            const response = await axiosInstance.post('/event/booking', {
                userId: user._id,
                eventId: eventId
            });
            console.log('Booking response:', response.data);
            fetchMyBookings();  
            toast("Event booked successfully!");
        } catch (error) {
            console.error("Error booking event:", error);
        }
    };

    return (        <div>
            <h1 className="text-2xl font-bold mb-4" >Events Page</h1>

        {events.length === 0 ? (
            <p className="text-gray-600 mt-4">No events available at the moment.</p>
        ) : (
            <ul className="space-y-4">
                {events.map(event => (
                    <li key={event._id} className="p-4 border border-gray-200 rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800">{event.title}</h2>
                        <p className="text-gray-600">{event.description}</p>
                        <p className="text-sm text-gray-500">Date: {new Date(event.date).toLocaleDateString()}</p>
                        { myBookings.some(booking => booking?.eventId?._id === event._id) ? (
                            <p className="mt-2 text-green-600 font-semibold">Already Booked</p>
                        ) : (
                            <button onClick={() => handleBookEvent(event._id)} className="mt-2 bg-indigo-600 text-white py-1 px-3 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Book Now</button>
                        )}
                    </li>
                ))}
            </ul>
        )}
            
        </div>
    )
 }

    export default Events;