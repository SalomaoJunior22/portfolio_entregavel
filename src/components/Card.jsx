export default function Card({ title, children }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-2 text-lg font-semibold break-words">{title}</h2>
      {children}
    </article>
  )
}
