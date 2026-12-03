import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value); // RxJS stream debounces this
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search a city (e.g. London, Tokyo, Paris,FR)"
        aria-label="City name"
      />
      <button type="submit" disabled={loading}>
        {loading ? <span className="spinner" /> : 'Search'}
      </button>
    </form>
  );
}
