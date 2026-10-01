import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/',          label: 'Início',    end: true },
  { to: '/escritores', label: 'Escritores' },
  { to: '/leituras',  label: 'Leituras' },
  { to: '/contato',   label: 'Contato' },
  { to: '/sobre',     label: 'Sobre' },
  { to: '/galeria',   label: 'Dark Art' },
  { to: '/corrente',  label: 'A Corrente Atlântica' },
  { to: '/tracks',    label: 'Tracks' },
  { to: '/reviews',   label: 'Reviews' },
]

export default function Header() {
  return (
    <header>
      <h1 id="main-title">O Subterfúgio</h1>
      <nav>
        {navLinks.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
