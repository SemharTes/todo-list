function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div>
      <label htmlFor="filterInput" className="label">
        Search todos:
      </label>
      <input
        className="input"
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search by title..."
        maxLength={100}
      />
    </div>
  );
}

export default FilterInput;
