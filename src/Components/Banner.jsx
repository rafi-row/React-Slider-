import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SlickSlider = Slider.default ? Slider.default : Slider;

const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      <SlickSlider {...settings}>
        <div>
          <h2 style={{ background: "red", padding: "100px", color: "#fff" }}>
            Slide One
          </h2>
        </div>
        <div>
          <h2 style={{ background: "green", padding: "100px", color: "#fff" }}>
            Slide Two
          </h2>
        </div>
        <div>
          <h2 style={{ background: "blue", padding: "100px", color: "#fff" }}>
            Slide Three
          </h2>
        </div>
      </SlickSlider>
    </div>
  );
};

export default Banner;
