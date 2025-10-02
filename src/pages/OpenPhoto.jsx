import React from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { FaDownload, FaExternalLinkAlt, FaHeart } from "react-icons/fa";
import { useFavorites } from "../context/Favorites";

const OpenPhoto = () => {
  const location = useLocation();
  const { photo } = location.state || {};
  const { addToFavorites, favorites } = useFavorites();

  const isPhotoInFavorites = favorites.some(
    (favPhoto) => favPhoto.id === photo.id
  );

  const handleAddToFavorites = () => {
    addToFavorites(photo);
  };

  return (
    <div className="container mt-2 mb-4">
      {photo && (
        <>
          <Helmet>
            <title>{`Artify{Gallery}-${photo.slug}`}</title>
          </Helmet>

          <div className="card box-shadow">
            <div className="card-body">
              <h2 className="card-title">{photo.alt_description}</h2>
              <div className="row">
                <div
                  className="col-md-6 text-center mb-3"
                  onClick={() => window.open(photo.urls.regular)}
                >
                  <img
                    src={photo.urls.small}
                    alt={photo.description}
                    className="img-fluid b-radius onhover box-shadow"
                  />
                </div>
                <div className="col-md-5 mt-4">
                  <ul className="list-group">
                    <li className="list-group-item">
                      <strong>ID:</strong> {photo.id}
                    </li>
                    <li className="list-group-item">
                      <strong>Color:</strong>{" "}
                      <span
                        style={{
                          backgroundColor: photo.color,
                          color: "white",
                          padding: "3px 8px",
                          borderRadius: "3px",
                        }}
                      >
                        {photo.color}
                      </span>
                    </li>
                    <li className="list-group-item">
                      <strong>Description:</strong>{" "}
                      {photo.description === ""
                        ? photo.alt_description
                        : photo.description}
                    </li>
                    <li className="list-group-item">
                      <strong>Width:</strong> {photo.width}px
                    </li>
                    <li className="list-group-item">
                      <strong>Height:</strong> {photo.height}px
                    </li>
                    <li className="list-group-item">
                      <strong>Uploaded by:</strong> {photo.user.name}
                    </li>
                    <li className="list-group-item">
                      <strong>Likes:</strong> {photo.likes}
                    </li>
                  </ul>
                  <div className="mt-3">
                    <a
                      href={photo.links.html}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary me-2"
                    >
                      <FaExternalLinkAlt /> View on Unsplash
                    </a>
                    <a
                      href={photo.links.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success"
                    >
                      <FaDownload /> Download
                    </a>
                    <button
                      className="btn btn-search mx-2"
                      onClick={handleAddToFavorites}
                      disabled={isPhotoInFavorites}
                    >
                      <FaHeart size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OpenPhoto;
