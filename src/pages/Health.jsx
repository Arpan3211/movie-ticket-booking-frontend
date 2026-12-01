import { useQuery } from '@tanstack/react-query'
import { getHealth } from '../api/health'

export default function Health() {
  const { data, error, isPending, refetch, isFetching } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
  })

  return (
    <>
      <h1>API Health</h1>
      {isPending && <p>Checking…</p>}
      {error && <p className="error">{error.message}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
      <button onClick={() => refetch()} disabled={isFetching}>Recheck</button>
    </>
  )
}
