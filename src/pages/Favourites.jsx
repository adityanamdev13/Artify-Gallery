import React from "react";
import { useFavorites } from "../context/Favorites";
import { BsTrash } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";

const Favourites = () => {
  const { favorites, removeFromFavorites } = useFavorites();
  const navigate = useNavigate();

  const handleRemoveFromFavorites = (photoId) => {
    removeFromFavorites(photoId);
  };

  const handlePhotoClick = (photoId) => {
    const selectedPhoto = favorites.find((photo) => photo.id === photoId);
    navigate(`/photo/${photoId}`, { state: { photo: selectedPhoto } });
  };

  const chunkArray = (array, size) => {
    const chunkedArr = [];
    for (let i = 0; i < array.length; i += size) {
      chunkedArr.push(array.slice(i, i + size));
    }
    return chunkedArr;
  };

  const chunkedFavorites = chunkArray(favorites, 4);

  return (
    <div className="container">
      <h1 className="text-center my-4">Favorite Photos</h1>
      {favorites.length === 0 ? (
        <p className="text-center">No favorite photos yet.</p>
      ) : (
        chunkedFavorites.map((chunk, index) => (
          <div className="row mb-4" key={index}>
            {chunk.map((photo, idx) => (
              <div className="col-md-3" key={idx}>
                <div className="card object-fit">
                  <div
                    onClick={() => handlePhotoClick(photo.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <img
                      src={photo.urls.small}
                      className="card-img-top"
                      alt={photo.alt_description}
                    />
                  </div>

                  <div className="card-body">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemoveFromFavorites(photo.id)}
                    >
                      <BsTrash /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default Favourites;
