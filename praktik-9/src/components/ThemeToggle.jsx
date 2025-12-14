import React from 'react'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = () => {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <button 
      onClick={toggleTheme}
      className={`theme-toggle ${theme}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span style={{ color: isDark ? '#2600FE0F' : '#1F319FE0F' }}>
        {isDark ? '☀️' : '🌙'}
      </span>
      <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  )
}

export default ThemeToggle
