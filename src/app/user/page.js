import React from "react";
import Link from "next/link";
export const metadata = {
  title: "Users",
  description: "Users Page",
};
async function User() {
  let data = [];
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Error fetching user data:", error);
  }
  async function ViewDetails() {
    "use server";
    redirect("/user/[userId]");
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen">
      {data.map((user) => (
        <div
          key={user.id}
          className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <h2 className="text-2xl font-bold text-blue-800 mb-4">{user.name}</h2>
          <p className="text-gray-700 mb-2">Email: {user.email}</p>
          <p className="text-gray-700 mb-2">Phone: {user.phone}</p>
          <p className="text-gray-700">Website: {user.website}</p>
          <Link href={`/user/${user.id}`}>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-300 cursor-pointer">
              View Details
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
export default User;
