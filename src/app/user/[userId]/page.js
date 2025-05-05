import { notFound, redirect } from "next/navigation";
import React from "react";

export async function generateMetadata({ params }) {
  const p = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${p.userId}`
  );
  const data = await res.json();
  return {
    title: data.name,
  };
}

async function Details({ params }) {
  const p = await params;
  let data;
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${p.userId}`
    );
    data = await res.json();
    if (!res.ok || !data || Object.keys(data).length === 0) {
      notFound();
    }
  } catch (error) {
    notFound();
  }

  async function GoBack() {
    "use server";
    redirect("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4">
      <div className="w-full max-w-xl p-8 bg-white rounded-2xl shadow-2xl border border-gray-100">
        <h2 className="text-4xl font-bold text-blue-800 mb-6 text-center">{data.name}</h2>
        <div className="space-y-4 text-gray-700 text-lg">
          <p><span className="font-semibold text-blue-700">📧 Email:</span> {data.email}</p>
          <p><span className="font-semibold text-blue-700">📞 Phone:</span> {data.phone}</p>
          <p><span className="font-semibold text-blue-700">🌐 Website:</span> {data.website}</p>
        </div>
        <form action={GoBack} className="mt-8">
          <button className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-lg shadow-md transition duration-300">
             Back to Home
          </button>
        </form>
      </div>
    </div>
  );
}

export default Details;
