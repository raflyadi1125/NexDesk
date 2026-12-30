import AssignForm from '../../components/AssignForm'
import PageHeader from '../../components/PageHeader'
import TicketList from '../../components/TicketList'
import { useAllTickets } from '../../hooks/useAllTickets'

const FINISHED_STATUSES = ['RESOLVED', 'CLOSED']

export default function TicketsPage() {
  const { tickets, error, isLoading, assign } = useAllTickets()

  return (
    <>
      <PageHeader title="Kelola Tiket" />
      {error && <p role="alert" className="mb-3 text-red-300">{error}</p>}
      {isLoading ? (
        <p>Memuat...</p>
      ) : (
        <TicketList tickets={tickets} renderActions={(ticket) =>
          !FINISHED_STATUSES.includes(ticket.status) && (
            <AssignForm ticket={ticket} onAssign={assign} />
          )} />
      )}
    </>
  )
}