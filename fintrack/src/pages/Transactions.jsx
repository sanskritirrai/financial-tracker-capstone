import React from 'react'

function Transactions({ transactions }) {
  return (
    <div className='min-h-screen bg-gray-100 p-8'>
      <h1 className='text-4xl font-bold mb-8 text-gray-800'>
        Transactions
      </h1>

      <div className='space-y-5'>
        {transactions.map((item) => (
          <div
            key={item.id}
            className='bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition flex justify-between items-center'
          >
            <div>
              <h2 className='font-bold text-lg text-gray-800'>
                {item.title}
              </h2>

              <p className='text-gray-500'>{item.category}</p>
            </div>

            <div>
              <p
                className={`font-bold text-xl ${
                  item.type === 'income'
                    ? 'text-green-500'
                    : 'text-red-500'
                }`}
              >
                ₹{item.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Transactions