import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

export default function Home() {
  const navigate = useNavigate()
  return (
    <section>
      <h1 className="mb-4 text-4xl font-bold">Olá, este é o meu portfólio</h1>
      <p className="mb-6">Sou estudante de desenvolvimento web e estou aprendendo React.</p>
      <Button onClick={() => navigate('/projetos')}>Ver projetos</Button>
    </section>
  )
}
