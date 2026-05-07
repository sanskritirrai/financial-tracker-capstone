import React from 'react'
import ExpenseChart from '../components/ExpenseChart'

function Dashboard({ transactions }) {
  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((acc, item) => acc + item.amount, 0)

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((acc, item) => acc + item.amount, 0)

  const balance = income - expenses

  return (
    <div className='min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-8'>
      <div className='mb-8'>
        <h1 className='text-4xl font-bold text-gray-800'>
          Financial Dashboard
        </h1>

        <p className='text-gray-500 mt-2'>
          Track your money and spending habits
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        <div className='bg-white rounded-3xl p-6 shadow-lg border border-gray-100'>
          <p className='text-gray-500 mb-2'>Total Balance</p>
          <h2 className='text-4xl font-bold text-indigo-600'>
            ₹{balance}
          </h2>
        </div>

        <div className='bg-white rounded-3xl p-6 shadow-lg border border-gray-100'>
          <p className='text-gray-500 mb-2'>Income</p>
          <h2 className='text-4xl font-bold text-green-500'>
            ₹{income}
          </h2>
        </div>

        <div className='bg-white rounded-3xl p-6 shadow-lg border border-gray-100'>
          <p className='text-gray-500 mb-2'>Expenses</p>
          <h2 className='text-4xl font-bold text-red-500'>
            ₹{expenses}
          </h2>
        </div>
      </div>

      <div className='bg-white rounded-3xl shadow-lg p-6'>
        <ExpenseChart transactions={transactions} />
      </div>
    </div>
  )
}

export default Dashboard