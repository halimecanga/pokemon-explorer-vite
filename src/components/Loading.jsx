import React from 'react';
import './Loading.css';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="pokeball">
          <div className="pokeball-top"></div>
          <div className="pokeball-bottom"></div>
          <div className="pokeball-center"></div>
        </div>
      </div>
      <p className="loading-text">Pokemon yükleniyor...</p>
    </div>
  );
};

export default Loading;
