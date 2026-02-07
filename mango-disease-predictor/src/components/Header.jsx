import React from 'react';

const Header = ({ language, toggleLanguage }) => {
  const texts = {
    en: {
      title: "Tomato Disease Predictor",
      languageButton: "मराठी"
    },
    mr: {
      title: "टोमॅटो रोगांचा अंदाज लावणारा",
      languageButton: "English"
    }
  };

  const currentTexts = texts[language];

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">{currentTexts.title}</div>
        <button className="language-toggle" onClick={toggleLanguage}>
          {currentTexts.languageButton}
        </button>
      </div>
    </header>
  );
};

export default Header;
