import React from 'react';

export const metadata = {
  title: "About",
  description: "About Page",
};

function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
      <p className="text-lg text-gray-600 text-center max-w-2xl">
        Welcome to the About page. Here you can find information about our mission, vision, and team.
      </p>
    </div>
  );
}

export default About;