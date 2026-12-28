export default function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="gloss rounded-3xl p-5">
      <p className="text-sm text-brand-100">{label}</p>
      <p className="text-3xl font-bold text-brand-300">{value}</p>
    </div>
  )
}