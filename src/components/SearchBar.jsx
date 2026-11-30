const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-bar">
      <input
        type="search"
        aria-label="Search projects"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      {searchTerm && (
        <button
          type="button"
          className="clear-button"
          onClick={() => onSearchChange('')}
        >
          Clear
        </button>
      )}
    </div>
  )
}

export default SearchBar