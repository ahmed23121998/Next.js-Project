"use client";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

function UserUI() {
  const [user, setUser] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [editInputs, setEditInputs] = useState({});

  async function getAllUsers() {
    const res = await fetch("/users");
    const data = await res.json();
    setUser(data);
  }

  async function AddUser() {
    if (!userInput.trim()) {
      toast.error("Please enter a name");
      return;
    }

    await fetch("/users", {
      method: "POST",
      body: JSON.stringify({ name: userInput }),
    });
    getAllUsers();
    setUserInput("");
    toast.success("User added successfully!");
  }

  async function DeleteUser(id) {
    await fetch("/users", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    getAllUsers();
    toast.success("User deleted successfully!");
  }

  async function UpdateUser(id) {
    const name = editInputs[id];
    if (!name?.trim()) {
      toast.error("Please enter a new name");
      return;
    }

    await fetch("/users", {
      method: "PUT",
      body: JSON.stringify({ id, name }),
    });
    getAllUsers();
    toast.success("User updated successfully!");
    setEditInputs((prev) => ({ ...prev, [id]: "" }));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 py-10 px-6 flex flex-col items-center">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="mb-6 flex flex-col md:flex-row items-center gap-4">
        <input type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)} placeholder="Enter user name" className="p-3 border border-gray-300 rounded-lg shadow-sm w-64" />
        <button onClick={AddUser} className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300" > Add User </button>
        <button onClick={getAllUsers} className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-300" >Get All Users</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {user.map((user, index) => (
          <div key={user.id || index} className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-blue-800 mb-2">{user.name}</h2>
              <p className="text-gray-700 mb-4">{user.email}</p>
              <input type="text" placeholder="New name" value={editInputs[user.id] || ""} onChange={(e) =>setEditInputs((prev) => ({ ...prev, [user.id]: e.target.value }))}className="p-2 border rounded w-full mb-2"/>
            </div>
            <div className="flex justify-between gap-2">
              <button onClick={() => UpdateUser(user.id)} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">Update</button>
              <button onClick={() => DeleteUser(user.id)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserUI;
