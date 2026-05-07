import React, { useState } from 'react'

function TransactionForm() {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const transaction = {
      title,
      amount
    }

    console.log(transaction)

    setTitle('')
    setAmount('')
  }

  return (
    <form onSubmit={handleSubmit} className='bg-white p-6 rounded-xl shadow'>
      <input
        type='text'
        placeholder='Transaction Title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className='w-full border p-3 rounded mb-4'
      />

      <input
        type='number'
        placeholder='Amount'
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className='w-full border p-3 rounded mb-4'
      />

      <button
        type='submit'
        className='bg-blue-500 text-white px-6 py-3 rounded-lg w-full'
      >
        Add Transaction
      </button>
    </form>
  )
}

export default TransactionForm