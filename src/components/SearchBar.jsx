import { CiSearch } from "react-icons/ci";

const SearchBar = ({ search, setSearch }) => {
  return (
     <div className="relative mt-8 max-w-md mx-auto">
      <CiSearch className="absolute left-3 top-4 text-gray-400 text-xl" />

      <input
        type="text"
        placeholder="Search author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 pl-10 py-2 rounded-lg h-12"
      />
    </div>
  )
}

export default SearchBar

