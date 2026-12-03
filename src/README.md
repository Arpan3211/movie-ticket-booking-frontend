# Client structure

The app is split by who uses it. Each module owns its API calls, pages, layout, styles and routes.

```
src/
  app/            router.jsx: composes every module's routes (nothing else)
  main.jsx        providers + app entry
  modules/
    auth/         login, signup, session (AuthContext), route guards, auth API
    user/         moviegoer site at "/"        api/ pages/ components/ layouts/ styles/ routes.jsx
    admin/        admin portal at "/admin"     api/ pages/ constants/ layouts/ routes.jsx
    owner/        theatre-owner portal "/owner"  pages/ layouts/ routes.jsx (no API yet)
  shared/         used by 2+ modules: api/client (axios + silent refresh), components/, layouts/PortalLayout,
                  constants/roles, lib/, styles/
```

Rules
- A module's `api/` files are the only place that module calls the backend. Pages never use axios directly.
- Modules don't import each other's internals. They may import `@/shared/*` and the auth module's public surface
  (`@/modules/auth`: `useAuth`, route guards, `getMe`).
- Role access is enforced in the module's `routes.jsx` (`RequireAuth` + `RequireRole`), matching the server's `authorize()`.
- A new feature goes in the module for the role that uses it. Move code to `shared/` only when a second module needs it.
- `@` is an alias for `src/` (see `vite.config.js`).
