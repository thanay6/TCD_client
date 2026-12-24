import { useState } from 'react'
export default function SearchBar({ onSearch, compact = false, initialValue = '' }) {
  const [query, setQuery] = useState(initialValue)

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(query.trim())
  }

  return (
    <form className={`search-bar${compact ? ' search-bar-compact' : ''}`} onSubmit={handleSubmit}>
      <label className="search-field">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <span className="visually-hidden">Search skills, roles, or consultants</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search skills or roles" />
      </label>
      <button className="button button-primary search-submit" type="submit">Find consultants <span>→</span></button>
    </form>
  )
}
