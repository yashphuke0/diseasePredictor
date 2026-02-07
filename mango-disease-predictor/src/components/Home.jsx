import React from 'react';

const Home = ({ language, onStartScan }) => {
  const texts = {
    en: {
      title: "Tomato Disease Predictor",
      subtitle: "Identify diseases in your tomato plants instantly",
      scanButton: "Scan Plant",
      description: "Take a photo of your tomato leaves and get instant disease diagnosis with treatment recommendations."
    },
    mr: {
      title: "टोमॅटो रोगांचा अंदाज लावणारा",
      subtitle: "तुमच्या टोमॅटो वनस्पतींमधील रोगांची त्वरित ओळख करा",
      scanButton: "वनस्पती स्कॅन करा",
      description: "तुमच्या टोमॅटो पानांची फोटो काढा आणि उपचार शिफारसींसह त्वरित रोग निदान मिळवा."
    }
  };

  const currentTexts = texts[language];

  return (
    <div className="page home-page">
      <div className="home-content">
        <div className="home-icon">T</div>
        <h1 className="home-title">{currentTexts.title}</h1>
        <p className="home-subtitle">{currentTexts.subtitle}</p>
        <p className="home-description">{currentTexts.description}</p>
        
        <button className="scan-button" onClick={onStartScan}>
          {currentTexts.scanButton}
        </button>
      </div>
    </div>
  );
};

export default Home;
