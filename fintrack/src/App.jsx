import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import AddTransaction from './pages/AddTransaction'
import Profile from './pages/Profile'

function App() {
  const [transactions, setTransactions] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction])
  }

  return (
    <div className={darkMode ? 'dark bg-gray-900 text-white min-h-screen' : 'bg-gray-100 min-h-screen'}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />

          <Route
            path='/dashboard'
            element={<Dashboard transactions={transactions} />}
          />

          <Route
            path='/transactions'
            element={<Transactions transactions={transactions} />}
          />

          <Route
            path='/add-transaction'
            element={<AddTransaction addTransaction={addTransaction} />}
          />

          <Route
            path='/profile'
            element={
              <Profile
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                transactions={transactions}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App