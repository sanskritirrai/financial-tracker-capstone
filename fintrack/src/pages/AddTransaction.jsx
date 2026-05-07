import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddTransaction({ addTransaction }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('expense')

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    addTransaction({
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
      type
    })

    navigate('/dashboard')
  }

  return (
    <div className='min-h-screen flex justify-center items-center bg-linear-to-br from-indigo-100 to-gray-200 p-8'>
      <form
        onSubmit={handleSubmit}
        className='bg-white w-full max-w-lg rounded-3xl shadow-2xl p-10'
      >
        <h1 className='text-3xl font-bold mb-8 text-gray-800 text-center'>
          Add Transaction
        </h1>

        <div className='space-y-5'>
          <input
            type='text'
            placeholder='Transaction Title'
            className='w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-400'
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type='number'
            placeholder='Amount'
            className='w-full p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-400'
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            className='w-full p-4 rounded-xl border border-gray-300'
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Salary</option>
          </select>

          <select
            className='w-full p-4 rounded-xl border border-gray-300'
            onChange={(e) => setType(e.target.value)}
          >
            <option value='expense'>Expense</option>
            <option value='income'>Income</option>
          </select>

          <button className='w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition'>
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTransaction