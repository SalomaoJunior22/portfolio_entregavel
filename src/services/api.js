// Troque pelo seu usuário do GitHub
export const GITHUB_USER = 'SalomaoJunior22'

export async function getRepositories() {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`,
  )
  if (!response.ok) throw new Error(`Erro ${response.status} ao buscar repositórios`)
  return response.json()
}
