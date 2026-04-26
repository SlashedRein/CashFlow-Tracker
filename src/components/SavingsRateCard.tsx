export default function SavingsRateCard({ rate }: { rate: number }) {
  const isSafe = rate >= 45;

  return (
    <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-sm">
      <h2 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-4">Savings Rate</h2>
      <div className={`text-6xl font-mono tracking-tighter ${isSafe ? 'text-white' : 'text-red-900'}`}>
        {rate}%
      </div>
      
      <div className="mt-8 w-full bg-zinc-900 h-[2px]">
        <div 
          className={`h-full transition-all duration-1000 ${isSafe ? 'bg-white' : 'bg-red-900'}`}
          style={{ width: `${Math.min(rate, 100)}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between mt-2">
        <span className="text-[9px] text-zinc-600 uppercase">Current: {rate}%</span>
        <span className="text-[9px] text-zinc-600 uppercase">Target: 45%</span>
      </div>
    </div>
  )
}