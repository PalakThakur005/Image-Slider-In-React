import React, { useState } from 'react'
import SimpleImageSlider from "react-simple-image-slider";
import "./Imageslider.css"

const Imageslider = () => {
  const [currentIndex , setCurrentIndex] = useState(0);

  const movies =
  [
    {
      "id": 1,
      "title": "Inception",
      "image": "https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      "description": "A thief steals secrets through dream-sharing technology.",
      "rating": 8.8
    },
    
    {
      "id": 2,
      "title": "Interstellar",
      "image": "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      "description": "A mission to save humanity through space.",
      "rating": 8.6
    },
    {
      "id": 3,
      "title": "Avengers: Endgame",
      "image": "https://image.tmdb.org/t/p/w1280/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      "description": "Avengers assemble to reverse Thanos.",
      "rating": 8.4
    },
    {
      "id": 4,
      "title": "Titanic",
      "image": "https://image.tmdb.org/t/p/w1280/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      "description": "A tragic love story at sea.",
      "rating": 7.9
    },

    
    {
      "id": 5,
      "title": "Fight Club",
      "image": "https://image.tmdb.org/t/p/w1280/52AfXWuXCHn3UjD17rBruA9f5qb.jpg",
      "description": "An underground fight club emerges.",
      "rating": 8.8
    },
    {
      "id": 6,
      "title": "Joker",
      "image": "https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
      "description": "A man's descent into madness.",
      "rating": 8.4
    },
    {
      "id": 7,
      "title": "Gladiator",
      "image": "https://image.tmdb.org/t/p/w1280/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
      "description": "A general seeks revenge.",
      "rating": 8.5
    },
    {
      "id": 8,
      "title": "The Matrix",
      "image": "https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
      "description": "Reality is a simulation.",
      "rating": 8.7
    },

    {
      "id": 9,
      "title": "Dune",
      "image": "https://image.tmdb.org/t/p/w1280/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
      "description": "Battle for a desert planet.",
      "rating": 8.0
    },
   
    {
      "id": 10,
      "title": "Black Panther",
      "image": "https://image.tmdb.org/t/p/w1280/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
      "description": "The king of Wakanda rises.",
      "rating": 7.3
    },
    {
      "id": 11,
      "title": "Spider-Man: No Way Home",
      "image": "https://image.tmdb.org/t/p/w1280/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
      "description": "Multiverse chaos begins.",
      "rating": 8.2
    },

    {
      "id": 12,
      "title": "3 Idiots",
      "image": "https://image.tmdb.org/t/p/w1280/66A9MqXOyVFCssoloscw79z8Tew.jpg",
      "description": "College life and friendship.",
      "rating": 8.4
    }
  ]

const images = movies.map(item => ({ url: item.image }));
  return (

   
   <div className="slider-container">

  {/* Slider */}
  <SimpleImageSlider
    width={1000}
    height={500}
    images={images}
    showBullets={true}
    showNavs={true}
    autoPlay={true}
    slideDuration={0.5}
    onCompleteSlide={(index) => setCurrentIndex(index)}
  />

  {/* Overlay Content */}
  <div className="slider-overlay">
  <div className="slider-content-left">
    
    <h1 className="slider-title">
      {movies[currentIndex]?.title}
    </h1>

    <p className="slider-desc">
      {movies[currentIndex]?.description}
    </p>

    <div className="slider-rating">
      ⭐ {movies[currentIndex]?.rating}/10
    </div>

  </div>
</div>

  </div>


  )
}

export default Imageslider
