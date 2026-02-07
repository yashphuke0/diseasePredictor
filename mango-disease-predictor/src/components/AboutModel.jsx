import React from 'react';

const AboutModel = ({ language }) => {
  const texts = {
    en: {
      title: "About Our AI Model",
      description: "Our tomato disease prediction model uses advanced computer vision and machine learning techniques to identify common tomato diseases from leaf images.",
      features: [
        "Trained on thousands of tomato leaf images",
        "Identifies 10+ common tomato diseases",
        "Provides treatment recommendations",
        "Mobile-optimized for field use",
        "Regular model updates for accuracy"
      ],
      accuracy: "Model Accuracy",
      accuracyValue: "94.2%",
      disclaimer: "Disclaimer: This is a demonstration app. For actual disease diagnosis, please consult with agricultural experts."
    },
    mr: {
      title: "आमच्या AI मॉडेलबद्दल",
      description: "आमचा टोमॅटो रोगांच्या अंदाजाचा मॉडेल पानांच्या प्रतिमांवरून सामान्य टोमॅटो रोगांची ओळख करण्यासाठी प्रगत संगणक दृष्टी आणि मशीन लर्निंग तंत्रज्ञान वापरतो.",
      features: [
        "हजारो टोमॅटो पानांच्या प्रतिमांवर प्रशिक्षित",
        "10+ सामान्य टोमॅटो रोगांची ओळख",
        "उपचार शिफारसी प्रदान करतो",
        "फील्ड वापरासाठी मोबाइल-अनुकूलित",
        "अचूकतेसाठी नियमित मॉडेल अपडेट्स"
      ],
      accuracy: "मॉडेल अचूकता",
      accuracyValue: "94.2%",
      disclaimer: "सूचना: हे एक प्रात्यक्षिक ऍप आहे. वास्तविक रोग निदानासाठी, कृपया कृषी तज्ञांशी सल्लामसलत करा."
    }
  };

  const currentTexts = texts[language];

  return (
    <div className="page">
      <h1 className="page-title">{currentTexts.title}</h1>
      
      <div className="model-info">
        <p className="model-description">{currentTexts.description}</p>
        
        <h2 className="model-title">{language === 'en' ? 'Key Features' : 'मुख्य वैशिष्ट्ये'}</h2>
        <ul className="model-features">
          {currentTexts.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
        
        <div className="text-center mb-2">
          <h3>{currentTexts.accuracy}</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
            {currentTexts.accuracyValue}
          </div>
        </div>
      </div>

      <div className="model-info">
        <h2 className="model-title">{language === 'en' ? 'Technology Stack' : 'तंत्रज्ञान स्टॅक'}</h2>
        <ul className="model-features">
          <li>React.js for frontend</li>
          <li>TensorFlow.js for AI inference</li>
          <li>Mobile-first responsive design</li>
          <li>Progressive Web App (PWA) support</li>
        </ul>
      </div>

      <div className="model-info">
        <p style={{ fontSize: '0.9rem', color: '#666', fontStyle: 'italic' }}>
          {currentTexts.disclaimer}
        </p>
      </div>
    </div>
  );
};

export default AboutModel;
