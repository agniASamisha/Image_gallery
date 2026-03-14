import { useState, useMemo, useReducer } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import { favouritesReducer } from "./reducer/favouritesReducer";

function App() {

  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);
const [favourites, dispatch] = useReducer(
  favouritesReducer,
  JSON.parse(localStorage.getItem("favourites")) || []
);

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">

      <h2 className="text-3xl font-bold text-center">
        Our Latest Image Gallery
      </h2>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Gallery photos={filteredPhotos}
       favourites={favourites}
  dispatch={dispatch} />

    </div>
  );
}

export default App;
 