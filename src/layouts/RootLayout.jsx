import { NavLink, Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <>
      <header className="nav">
        <strong>MTB</strong>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/health">API Health</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
