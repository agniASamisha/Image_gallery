import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

const PhotoCard = ({ photo, favourites = [], dispatch }) => {

  const isFav = favourites.some((p) => p.id === photo.id);

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

      <div className="overflow-hidden">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex justify-between items-center p-4">

        <h2 className="text-lg font-semibold text-gray-800">
          {photo.author}
        </h2>

        <button
          onClick={() =>
            dispatch({ type: "TOGGLE_FAV", payload: photo })
          }
          className="text-2xl transition hover:scale-110"
        >
          {isFav ? (
            <FaHeart className="text-red-500" />
          ) : (
            <CiHeart className="text-gray-500" />
          )}
        </button>

      </div>
    </div>
  );
};

export default PhotoCard;
