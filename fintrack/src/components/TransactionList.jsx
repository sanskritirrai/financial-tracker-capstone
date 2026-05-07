import React from 'react'

function TransactionList({ transactions }) {
  return (
    <div className='space-y-4'>
      {transactions.map((item) => (
        <div
          key={item.id}
          className='bg-white p-4 rounded-lg shadow flex justify-between'
        >
          <div>
            <h2 className='font-semibold'>{item.title}</h2>
            <p className='text-gray-500'>{item.category}</p>
          </div>

          <p className='font-bold'>₹{item.amount}</p>
        </div>
      ))}
    </div>
  )
}

export default TransactionList