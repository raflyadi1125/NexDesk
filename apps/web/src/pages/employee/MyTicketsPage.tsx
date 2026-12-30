import PageHeader from '../../components/PageHeader'
import TicketForm from '../../components/TicketForm'
import TicketList from '../../components/TicketList'
import { useAuth } from '../../hooks/useAuth'
import { useTickets } from '../../hooks/useTickets'

export default function MyTicketsPage() {
  const { session } = useAuth()
  const email = session?.email ?? ''
  const { tickets, error, isLoading, addTicket } = useTickets(email)

  return (
    <>
      <PageHeader title="Tiket Saya" />
      <div className="grid gap-4 lg:grid-cols-2">
        <TicketForm reporterEmail={email} onSubmit={addTicket} />
        <section>
          {error && <p role="alert" className="mb-3 text-red-300">{error}</p>}
          {isLoading ? <p>Memuat...</p> : <TicketList tickets={tickets} />}
        </section>
      </div>
    </>
  )
}