import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

function ExpenseChart({ transactions }) {
  const expenseData = transactions.filter(
    (item) => item.type === 'expense'
  )

  const categoryTotals = {}

  expenseData.forEach((item) => {
    if (categoryTotals[item.category]) {
      categoryTotals[item.category] += item.amount
    } else {
      categoryTotals[item.category] = item.amount
    }
  })

  const chartData = Object.keys(categoryTotals).map((category) => ({
    name: category,
    value: categoryTotals[category]
  }))

  const colors = [
    '#6366f1',
    '#22c55e',
    '#ef4444',
    '#f59e0b',
    '#06b6d4'
  ]

  return (
    <div className='bg-white rounded-3xl shadow-lg p-6 h-[400px]'>
      <h2 className='text-2xl font-bold mb-4 text-gray-800'>
        Expense Breakdown
      </h2>

      {chartData.length === 0 ? (
        <p className='text-gray-500'>
          No expense data available
        </p>
      ) : (
        <ResponsiveContainer width='100%' height='90%'>
          <PieChart>
            <Pie
              data={chartData}
              dataKey='value'
              nameKey='name'
              outerRadius={120}
              label
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default ExpenseChart