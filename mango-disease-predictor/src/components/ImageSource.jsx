import React from 'react';

const ImageSource = ({ language, onCameraSelect, onGallerySelect, onBack }) => {
  const texts = {
    en: {
      title: "Select Image Source",
      camera: "Camera",
      gallery: "Gallery",
      cameraDesc: "Take a new photo",
      galleryDesc: "Choose from gallery",
      back: "Back"
    },
    mr: {
      title: "प्रतिमा स्रोत निवडा",
      camera: "कॅमेरा",
      gallery: "गॅलरी",
      cameraDesc: "नवीन फोटो काढा",
      galleryDesc: "गॅलरीमधून निवडा",
      back: "मागे"
    }
  };

  const currentTexts = texts[language];

  return (
    <div className="page image-source-page">
      <div className="page-header">
        <button className="back-button" onClick={onBack}>
          ← {currentTexts.back}
        </button>
        <h1 className="page-title">{currentTexts.title}</h1>
      </div>
      
      <div className="source-options">
        <div className="source-card" onClick={onCameraSelect}>
          <div className="source-icon">📷</div>
          <h3 className="source-title">{currentTexts.camera}</h3>
          <p className="source-description">{currentTexts.cameraDesc}</p>
        </div>
        
        <div className="source-card" onClick={onGallerySelect}>
          <div className="source-icon">🖼️</div>
          <h3 className="source-title">{currentTexts.gallery}</h3>
          <p className="source-description">{currentTexts.galleryDesc}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageSource;
