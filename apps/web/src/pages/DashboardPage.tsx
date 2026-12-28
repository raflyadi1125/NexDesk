import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { DASHBOARD_STATS } from '../data/dashboardStats'

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>
    </>
  )
}