import Card from '../components/Card'
import { useRepositories } from '../hooks/useRepositories'

export default function Projects() {
  const { repos, loading, error } = useRepositories()

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Projetos</h1>
      {loading && <p>Carregando...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && repos.length === 0 && <p>Nenhum repositório público.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((repo) => (
          <Card key={repo.id} title={repo.name}>
            <p className="mb-3">{repo.description || 'Sem descrição.'}</p>
            <a className="text-teal-700 underline dark:text-teal-400" href={repo.html_url} target="_blank" rel="noreferrer">
              Ver no GitHub
            </a>
          </Card>
        ))}
      </div>
    </section>
  )
}
