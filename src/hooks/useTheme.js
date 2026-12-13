import { useContext } from 'react'
import { ThemeContext } from '../contexts/themeContextObject'

export const useTheme = () => useContext(ThemeContext)
