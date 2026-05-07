import React from 'react'

function DashboardCard({ title, amount }) {
  return (
    <div className='bg-white p-6 rounded-xl shadow'>
      <h2 className='text-lg font-semibold'>{title}</h2>
      <p className='text-2xl mt-2'>₹{amount}</p>
    </div>
  )
}

export default DashboardCard