function FilterBar({ data, setFiltered }) {
  const filterOpen = () => {
    setFiltered(data.filter((r) => r.isOpen));
  };

  const filterAll = () => {
    setFiltered(data);
  };

  return (
    <div className="filter-bar">
      <button onClick={filterAll}>All</button>
      <button onClick={filterOpen}>Open Now</button>
    </div>
  );
}

export default FilterBar;
