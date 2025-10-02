import React from "react";
import { FaHeart, FaCamera, FaPaintBrush } from "react-icons/fa";
import { Helmet } from "react-helmet";

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <Helmet>
        <title>{`Artify{Gallery}-About Us`}</title>
      </Helmet>
      <div className="jumbotron jumbotron-fluid">
        <div className="container">
          <h1 className="display-4 text-center">Welcome to <span className=" fw-bold  ">
            Arti
            <span className="color-crimson">
              fy. <sub>{`{Gallery}`}</sub>
            </span>
          </span></h1>
          <p className="lead">
            Artify is a Professional Images Platform. We provide you with
            interesting content, focusing on dependability and Arts. Our passion
            for Images has driven us to create this booming online website.
          </p>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className="feature-box">
              <FaHeart className="icon  mt-3" />
              <h3>Passion</h3>
              <p>
                We are passionate about providing you with the best images that
                you will love.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box">
              <FaCamera className="icon  mt-3" />
              <h3>Quality</h3>
              <p>
                Our focus is on delivering high-quality images that captivate
                your imagination.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-box ">
              <FaPaintBrush className="icon mt-3" />
              <h3>Artistry</h3>
              <p>
                We celebrate the artistry behind every image we showcase in our
                website.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
      <div className="text-center quote m-4">Art is not a mirror held up to reality,<br /> but a hammer with which to shape it. </div>
        <p className="bg-secondary-subtle">
          Thank you for visiting our site. We hope you enjoy our images as much
          as we enjoy offering them to you. Have a nice day!
        </p>
        
      </div>
    </div>
  );
};

export default AboutUs;
