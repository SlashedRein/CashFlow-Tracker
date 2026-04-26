'use client'

import { useState } from 'react'
import { addTransaction, addIncome } from '@/app/server-actions'

export default function QuickActions({ kopiId }: { kopiId: string }) {
  const [kopiAmount, setKopiAmount] = useState('')
  const [incomeAmount, setIncomeAmount] = useState('')
  const [status, setStatus] = useState<string | null>(null)

  const handleKopi = async () => {
    setStatus('Loading Kopi...')
    const fd = new FormData()
    fd.append('amount', kopiAmount)
    fd.append('categoryId', kopiId)
    
    try {
      const res = await addTransaction(fd)
      if (res?.success) {
        setStatus('✅ Kopi Berhasil!')
        setKopiAmount('')
      } else {
        setStatus('❌ Gagal: ' + JSON.stringify(res?.error))
      }
    } catch (e: any) {
      setStatus('❌ Crash: ' + e.message)
    }
  }

  const handleIncome = async () => {
    setStatus('Loading Income...')
    const fd = new FormData()
    fd.append('amount', incomeAmount)
    
    try {
      const res = await addIncome(fd)
      if (res?.success) {
        setStatus('✅ Income Berhasil!')
        setIncomeAmount('')
      } else {
        setStatus('❌ Gagal: ' + JSON.stringify(res?.error))
      }
    } catch (e: any) {
      setStatus('❌ Crash: ' + e.message)
    }
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-full flex flex-col gap-6">
      {status && (
        <div className="bg-zinc-950 p-3 rounded text-sm font-mono text-zinc-300 border border-zinc-700">
          Status: {status}
        </div>
      )}
      
      <div>
        <h3 className="text-zinc-400 text-sm mb-4">Set Monthly Income</h3>
        <div className="flex gap-2">
          <input 
            type="number" 
            value={incomeAmount}
            onChange={(e) => setIncomeAmount(e.target.value)}
            placeholder="Rp..."
            className="bg-black border border-zinc-700 text-white p-2 rounded-lg w-full focus:outline-none focus:border-zinc-500"
          />
          <button 
            onClick={handleIncome}
            className="bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-all"
          >
            Save
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-zinc-400 text-sm mb-4">Quick Add: Kopi</h3>
        <div className="flex gap-2">
          <input 
            type="number" 
            value={kopiAmount}
            onChange={(e) => setKopiAmount(e.target.value)}
            placeholder="Nominal..."
            className="bg-black border border-zinc-700 text-white p-2 rounded-lg w-full focus:outline-none focus:border-zinc-500"
          />
          <button 
            onClick={handleKopi}
            className="bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-all"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
