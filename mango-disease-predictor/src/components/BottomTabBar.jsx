import React from 'react';

const BottomTabBar = ({ currentPage, setCurrentPage, language }) => {
  const texts = {
    en: {
      home: "Home",
      diseaseInfo: "Diseases",
      predict: "Predict",
      aboutModel: "About"
    },
    mr: {
      home: "मुख्यपृष्ठ",
      diseaseInfo: "रोग",
      predict: "अंदाज",
      aboutModel: "माहिती"
    }
  };

  const currentTexts = texts[language];

  const tabs = [
    { id: 'home', label: currentTexts.home, icon: 'Home' },
    { id: 'disease-info', label: currentTexts.diseaseInfo, icon: 'Diseases' },
    { id: 'predict', label: currentTexts.predict, icon: 'Predict' },
    { id: 'about-model', label: currentTexts.aboutModel, icon: 'Info' }
  ];

  const handleTabClick = (tabId) => {
    // Only allow navigation to main tabs, not intermediate flow pages
    if (['home', 'disease-info', 'about-model'].includes(tabId)) {
      setCurrentPage(tabId);
    }
  };

  return (
    <nav className="bottom-tab-bar">
      {tabs.map(tab => (
        <div
          key={tab.id}
          className={`tab-item ${currentPage === tab.id ? 'active' : ''}`}
          onClick={() => handleTabClick(tab.id)}
        >
          <div className="tab-icon">{tab.icon}</div>
          <div className="tab-label">{tab.label}</div>
        </div>
      ))}
    </nav>
  );
};

export default BottomTabBar;
