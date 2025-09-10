import React from 'react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="movie-poster-container">
      <div 
        className="background-image"
        style={{ backgroundImage: `url(/diario.jpg)` }}
      ></div>
      <div 
        className="corner-image"
        style={{ backgroundImage: `url(/cora.jpg)` }}
      ></div>
      <div className="movie-poster">
        <div className="poster-header">
          <h1 className="movie-title">
            GOOD NIGHT, MY DARLING
          </h1>
        </div>
        
        <div className="video-container">
          <video 
            className="movie-video" 
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src="/katha.mp4" type="video/mp4" />
            Tu navegador no soporta el elemento video.
          </video>
        </div>
        
        <div className="poster-footer">
          <div className="main-quote">
            PERDÓN MUJER MÍA, NO QUIERO SOLO ESTAR PARA LO BUENO, 
            TAMBIÉN PARA LO MALO Y LO MUY MALO
          </div>
          
          <div className="credits">
            <div className="credit-line">NOS VEMOS ESTE VIERNES PARA UNA SALIDA BONITA, NO FALTES</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
