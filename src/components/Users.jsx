import { useEffect, useState } from "react";
import axiosInstance from "../config/api";

const Users = () => {

    const[users, setUsers] = useState([]);
    useEffect(() => {
        // You can add logic here to fetch and display users if needed
        const fetchUsers = async () => {
            // Fetch users from API
            axiosInstance.get('/user/getall')
                .then(response => {
                    console.log('Users data:', response.data);
                    setUsers(response.data);
                    // setUsers(response.data); // Uncomment if you want to store users in state
                })
                .catch(error => {
                    console.error('Error fetching users:', error);
                });
        }
        fetchUsers();
    }, []);
  return (
    <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Users Page</h1>

        {users.length === 0 ? (
            <p className="text-gray-600 mt-4">No users found.</p>
        ) : (
            <ul className="space-y-4">
                {users.map(user => (
                    <li key={user._id} className="p-4 border border-gray-200 rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800">{user.firstname} {user.lastname}</h2>
                        <p className="text-gray-600">Email: {user.email}</p>

                        {user.isAdmin && <p className="text-sm text-green-600">Admin User</p>}
                    </li>
                ))}
            </ul>
        )}
        
    </div>
  );
}
export default Users;