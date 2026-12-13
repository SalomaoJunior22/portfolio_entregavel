import Card from '../components/Card'

export default function About() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Sobre mim</h1>
      <Card title="Tecnologias que estou estudando">
        <p>JavaScript, React, React Router e Tailwind CSS.</p>
      </Card>
    </section>
  )
}
