export default function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const city = e.target.city.value.trim();
    if (city) onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className="search-box">
      <input type="text" name="city" placeholder="Enter city..." />
      <button type="submit">Search</button>
    </form>
  );
}
