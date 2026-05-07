import React from 'react'

function Profile({ darkMode, setDarkMode, transactions }) {
  return (
    <div className='min-h-screen bg-gray-100 p-8'>
      <h1 className='text-4xl font-bold mb-8 text-gray-800'>
        Profile
      </h1>

      <div className='bg-white rounded-3xl shadow-lg p-8 max-w-md'>
        <div className='mb-6'>
          <h2 className='text-2xl font-bold text-gray-800'>
            User Dashboard
          </h2>

          <p className='text-gray-500 mt-1'>
            Manage preferences
          </p>
        </div>

        <div className='space-y-4'>
          <div className='bg-gray-100 p-4 rounded-xl'>
            <p className='text-gray-500'>Transactions Added</p>
            <h3 className='text-2xl font-bold'>
              {transactions.length}
            </h3>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className='w-full bg-gray-900 text-white py-4 rounded-xl hover:bg-black transition'
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Profile