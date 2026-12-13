import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import Button from './Button'

const links = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/projetos', label: 'Projetos' },
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-slate-200 dark:border-slate-700">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 p-4">
        <nav className="flex gap-5">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? 'font-bold text-teal-700 dark:text-teal-400' : 'hover:underline'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Button onClick={toggleTheme}>
          {theme === 'light' ? 'Tema escuro' : 'Tema claro'}
        </Button>
      </div>
    </header>
  )
}
