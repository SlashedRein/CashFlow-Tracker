'use client'

import { useState } from 'react'
import { addIncome } from '@/app/actions'

export default function IncomeForm() {
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!amount) {
      alert('Isi dulu nominalnya bos! 😅')
      return
    }
    setLoading(true)
    
    const formData = new FormData()
    formData.append('amount', amount)
    
    await addIncome(formData)
    
    setAmount('')
    setLoading(false)
    alert('Pemasukan berhasil dicatat! 💰')
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-full max-w-sm">
      <h3 className="text-zinc-400 text-sm mb-4">Set Monthly Income</h3>
      <div className="flex gap-2">
        <input 
          type="number" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Rp..."
          className="bg-black border border-zinc-700 text-white p-2 rounded-lg w-full focus:outline-none focus:border-zinc-500"
        />
        <button 
          onClick={handleSave}
          disabled={loading}
          className="bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-all"
        >
          {loading ? '...' : 'Save'}
        </button>
      </div>
    </div>
  )
}
