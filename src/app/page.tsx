import { supabase } from '@/lib/supabase'
import CoffeeButton from '@/components/CoffeeButton'
import SavingsRateCard from '@/components/SavingsRateCard'


export default async function Dashboard() {
  const KOPI_CATEGORY_ID = "9e043cb6-f4ef-4474-8487-a9e329db55df" // Pastiin UUID ini bener

  // 1. Ambil semua transaksi bulan ini
  const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()
  
  const { data: transactions } = await supabase
    .from('transactions')
    .select('amount, categories(is_expense)')
    .gte('transaction_date', startOfMonth)

  // 2. Hitung Total Income & Expense
  let totalIncome = 0
  let totalExpense = 0

  transactions?.forEach((t: any) => {
    if (t.categories.is_expense) {
      totalExpense += Number(t.amount)
    } else {
      totalIncome += Number(t.amount)
    }
  })

  // 3. Hitung Savings Rate (%)
  const currentSavings = totalIncome - totalExpense
  const savingsRate = totalIncome > 0 ? (currentSavings / totalIncome) * 100 : 0

  // 4. Hitung Sisa Hari & Safe to Spend (Jatah 55%)
  const today = new Date().getDate()
  const lastDay = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()
  const remainingDays = (lastDay - today) + 1
  
  const totalBudgetAllowed = totalIncome * 0.55
  const remainingBudget = totalBudgetAllowed - totalExpense
  const dailySafeSpend = remainingBudget > 0 ? remainingBudget / remainingDays : 0

  return (
    <main className="min-h-screen bg-black text-zinc-100 p-8 font-sans selection:bg-zinc-800">
      <header className="mb-12">
        <h1 className="text-xl font-light tracking-[0.2em] uppercase opacity-50">Financial Overview</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <section className="flex flex-col gap-6">
          <CoffeeButton categoryId={KOPI_CATEGORY_ID} />
        </section>

        {/* Statistik Real-time */}
        <section className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <SavingsRateCard rate={Math.round(savingsRate)} />
          
          <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-sm">
            <h2 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-4">Safe to Spend (Daily)</h2>
            <div className="text-4xl font-mono tracking-tighter">
              Rp {Math.round(dailySafeSpend).toLocaleString('id-ID')}
            </div>
            <p className="text-[10px] text-zinc-600 mt-4 uppercase">Based on 55% spending limit</p>
          </div>
        </section>
      </div>
    </main>
  )
}