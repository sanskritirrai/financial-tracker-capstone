import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className='text-4xl font-bold mb-4'>Welcome to SmartSpend</h1>
      <p className='text-lg text-gray-600 mb-6'>Track your expenses and manage your finances easily</p>
      <Link
        to='/dashboard'
        className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600'
      >
        Go to Dashboard
      </Link>
    </div>
  )
}

export default Home
