import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50'>
      <div>
        <h1 className='text-2xl font-bold text-indigo-600 tracking-wide'>
          SmartSpend
        </h1>
      </div>

      <div className='flex gap-8 text-gray-700 font-medium'>
        <Link to='/' className='hover:text-indigo-600 transition'>
          Home
        </Link>

        <Link to='/dashboard' className='hover:text-indigo-600 transition'>
          Dashboard
        </Link>

        <Link to='/transactions' className='hover:text-indigo-600 transition'>
          Transactions
        </Link>

        <Link to='/add-transaction' className='hover:text-indigo-600 transition'>
          Add
        </Link>

        <Link to='/profile' className='hover:text-indigo-600 transition'>
          Profile
        </Link>
      </div>
    </nav>
  )
}

export default Navbar