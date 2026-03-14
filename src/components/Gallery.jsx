import PhotoCard from "./PhotoCard";

const Gallery = ({ photos, favourites, dispatch  }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

      {photos.map((photo) => (
        <PhotoCard
         key={photo.id}
  photo={photo}
  favourites={favourites}
  dispatch={dispatch}
        />
      ))}

    </div>
  );
}

export default Gallery

