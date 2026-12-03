export const ROLES = Object.freeze({
  USER: 'USER',
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
})

export const ROLE_VALUES = Object.values(ROLES)

// Each role has its own portal; moviegoers use the public site
export const homeForRole = (role) =>
  role === ROLES.ADMIN ? '/admin' : role === ROLES.OWNER ? '/owner' : '/'
