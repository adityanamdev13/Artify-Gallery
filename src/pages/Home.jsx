import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { createApi } from "unsplash-js";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import Spinner from "../components/Spinner";

const Home = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [loading, setLoading] = useState(false);
  const [endOfList, setEndOfList] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsplash = createApi({
      accessKey: import.meta.env.VITE_UNSPLASH_ACCESS_KEY,
    });

    setLoading(true);
    unsplash.search
      .getPhotos({
        query: "random",
        perPage: perPage,
        page: page,
        orientation: "portrait",
      })
      .then((result) => {
        if (result.type === "success") {
          if (result.response.results.length === 0) {
            setEndOfList(true);
          } else {
            setPhotos([...photos, ...result.response.results]);
          }
        }
        setLoading(false);
      });
  }, [page, perPage]);

  const handlePhotoClick = (photoId) => {
    const selectedPhoto = photos.find((photo) => photo.id === photoId);
    navigate(`/photo/${photoId}`, { state: { photo: selectedPhoto } });
  };

  const chunkArray = (arr, size) => {
    const chunkedArray = [];
    for (let i = 0; i < arr.length; i += size) {
      chunkedArray.push(arr.slice(i, i + size));
    }
    return chunkedArray;
  };

  const fetchMoreData = () => {
    if (!loading && !endOfList) {
      setPage(page + 1);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`Artify{Gallery}-Home`}</title>
      </Helmet>
    
      <InfiniteScroll
        className=" container mt-3"
        dataLength={photos.length}
        next={fetchMoreData}
        hasMore={!endOfList}
        loader={<Spinner/>}
        endMessage={<p>No more images to load</p>}
      >
        {chunkArray(photos, 4).map((row, index) => (
          <div key={index} className="row mb-4">
            {row.map((photo) => (
              <div key={photo.id} className="col-md-3">
                <div
                  className="card dindong"
                  onClick={() => handlePhotoClick(photo.id)}
                >
                  <img
                    src={photo.urls.small}
                    alt={photo.description}
                    className="card-img-top oh hover-effect"
                  />
                  <div className="overlay">
                    <div className="text">View Details</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </InfiniteScroll>
    </>
  );
};

export default Home;
