import { useState } from "react";
import axiosInstance from "../config/api";
import { toast } from "react-toastify";

const AddEvent = () => {

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        totalSeats: '',
        location: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);

        const res = axiosInstance.post('/event/add', formData);
        console.log('Event added:', res.data);
         toast("Event added successfully!");
         setFormData({title: '',
        description: '',
        date: '',
        totalSeats: '',
        location: ''
    });
        // Here you would typically send the form data to your backend API
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Add Event Page</h1>
            <p>This is the Add Event page content.</p>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Event Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter event title" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter event description"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input type="text" name="date" value={formData.date} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter event date" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Total Seats</label>
                    <input type="number" name="totalSeats" value={formData.totalSeats} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter total seats" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter event location" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Add Event</button>
            </form>
        </div>
    )
}
export default AddEvent;