import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listUsers, updateUserRole } from '@/modules/admin/api/users'
import { useAuth } from '@/modules/auth'
import { ROLE_VALUES } from '@/shared/constants/roles'
import { PageHeader, Spinner } from '@/shared/components/ui'
import { formatDate } from '@/shared/lib/format'

export default function AdminUsers() {
  const { user: me } = useAuth()
  const queryClient = useQueryClient()
  const { data, isPending, error } = useQuery({ queryKey: ['users'], queryFn: listUsers })

  const roleMutation = useMutation({
    mutationFn: updateUserRole,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  })

  return (
    <>
      <PageHeader title="Users & roles" subtitle="Promote theatre owners and admins. Role changes sign the user out of other sessions." />
      {isPending && <Spinner />}
      {error && <p className="error">{error.message}</p>}
      {roleMutation.isError && <p className="error">{roleMutation.error.message}</p>}
      {data && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {data.data.users.map((u) => (
                <tr key={u.id}>
                  <td>
                    {u.name} {u.id === me.id && <span className="badge">You</span>}
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      // The server forbids changing your own role
                      disabled={u.id === me.id || roleMutation.isPending}
                      onChange={(e) => roleMutation.mutate({ id: u.id, role: e.target.value })}
                      aria-label={`Role for ${u.name}`}
                    >
                      {ROLE_VALUES.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </td>
                  <td>{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
