'use client'
import { useEffect, useState } from "react";

type User = {
  _id: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

type Props = {
  users: User[];
};

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
    const fetchuser = async () => {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();
        setUsers(data.users || []);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };
  
    useEffect(() => {
      fetchuser();
    }, []);
  return (
    <div className="space-y-6 px-5">
      {users.map((user) => (
        <div
          key={user._id}
          className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 flex justify-between items-center"
        >
          {/* Left Side */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {user.email}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Joined: {new Date(user.createdAt).toLocaleDateString()}
            </p>

            <div className="flex gap-3 mt-3">
              <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                {user.role}
              </span>

              <span
                className={`px-3 py-1 text-xs rounded-full ${
                  user.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {user.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          {/* Right Side Actions */}
          {/* <div className="flex gap-4">
            <button className="text-blue-600 hover:text-blue-700 transition">
              Edit
            </button>

            <button className="text-red-600 hover:text-red-700 transition">
              Delete
            </button>
          </div> */}
        </div>
      ))}

      {users.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No users found.
        </div>
      )}
    </div>
  );
}
