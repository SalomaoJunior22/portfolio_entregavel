import { useEffect, useState } from 'react'
import { getRepositories } from '../services/api'

export function useRepositories() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getRepositories()
      .then(setRepos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { repos, loading, error }
}
