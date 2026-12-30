import PageHeader from '../../components/PageHeader'
import StatusActions from '../../components/StatusActions'
import TicketList from '../../components/TicketList'
import { useAllTickets } from '../../hooks/useAllTickets'
import { useAuth } from '../../hooks/useAuth'

export default function AssignedTicketsPage() {
  const { session } = useAuth()
  const { tickets, error, isLoading, changeStatus } = useAllTickets()
  // Penyaringan ini hanya untuk tampilan, bukan pengamanan.
  const assigned = tickets.filter((ticket) => ticket.technicianEmail === session?.email)

  return (
    <>
      <PageHeader title="Tiket Ditugaskan" />
      {error && <p role="alert" className="mb-3 text-red-300">{error}</p>}
      {isLoading ? (
        <p>Memuat...</p>
      ) : (
        <TicketList tickets={assigned} renderActions={(ticket) => (
          <StatusActions ticket={ticket} onChange={changeStatus} />
        )} />
      )}
    </>
  )
}