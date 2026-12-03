import { useQuery } from '@tanstack/react-query'
import { getHealth } from '@/modules/admin/api/system'
import { PageHeader } from '@/shared/components/ui'

export default function AdminSystem() {
  const { data, error, isPending, refetch, isFetching } = useQuery({ queryKey: ['health'], queryFn: getHealth })

  return (
    <>
      <PageHeader
        title="System status"
        subtitle="Live check of the API."
        actions={
          <button className="btn btn-ghost" onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? 'Checking…' : 'Recheck'}
          </button>
        }
      />
      <div className="panel">
        {isPending && <p className="muted">Checking…</p>}
        {error && <p className="error">API unreachable: {error.message}</p>}
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
      </div>
    </>
  )
}
