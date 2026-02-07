import React from 'react';

const DiseaseInfo = ({ language }) => {
  const diseases = {
    en: [
      {
        name: "Anthracnose",
        description: "A fungal disease that causes dark, sunken lesions on leaves, stems, and fruits.",
        remedy: "Apply copper-based fungicides, improve air circulation, remove infected plant parts, and ensure proper drainage."
      },
      {
        name: "Powdery Mildew",
        description: "White powdery coating on leaves and shoots, caused by fungal infection.",
        remedy: "Use sulfur-based fungicides, increase air circulation, avoid overhead watering, and maintain proper spacing between plants."
      },
      {
        name: "Bacterial Black Spot",
        description: "Dark spots on leaves and fruits caused by bacterial infection.",
        remedy: "Apply copper-based bactericides, remove infected plant material, improve drainage, and avoid overhead irrigation."
      },
      {
        name: "Tomato Leaf Mold",
        description: "Fungal disease causing yellow spots on upper leaf surfaces with grayish-brown mold on the underside.",
        remedy: "Apply fungicides containing chlorothalonil or mancozeb, improve air circulation, remove infected leaves, and ensure good ventilation."
      },
      {
        name: "Leaf Spot",
        description: "Circular brown spots on leaves that can cause defoliation.",
        remedy: "Apply fungicidal sprays, remove fallen leaves, improve air circulation, and maintain proper watering practices."
      }
    ],
    mr: [
      {
        name: "अँथ्राक्नोज",
        description: "एक बुरशीजन्य रोग जो पाने, देठ आणि फळांवर गडद, खोलगट घाव तयार करतो.",
        remedy: "तांब्याच्या आधारावर फंगीसायड्स वापरा, हवेचा प्रवाह सुधारा, संक्रमित वनस्पती भाग काढा आणि योग्य निचरा सुनिश्चित करा."
      },
      {
        name: "पावडर मिल्ड्यू",
        description: "पाने आणि कोंबांवर पांढरा पावडरसारखा कोटिंग, बुरशीजन्य संक्रमणामुळे होतो.",
        remedy: "सल्फर-आधारित फंगीसायड्स वापरा, हवेचा प्रवाह वाढवा, वरून पाणी देणे टाळा आणि वनस्पतींमध्ये योग्य अंतर राखा."
      },
      {
        name: "बॅक्टेरियल ब्लॅक स्पॉट",
        description: "बॅक्टेरियल संक्रमणामुळे पाने आणि फळांवर गडद डाग.",
        remedy: "तांब्याच्या आधारावर बॅक्टेरिसायड्स वापरा, संक्रमित वनस्पती सामग्री काढा, निचरा सुधारा आणि वरून सिंचन टाळा."
      },
      {
        name: "टोमॅटो लीफ मोल्ड",
        description: "बुरशीजन्य रोग जो वरच्या पानाच्या पृष्ठभागावर पिवळे डाग आणि खालच्या बाजूला राखाडी-तपकिरी मोल्ड तयार करतो.",
        remedy: "क्लोरोथॅलोनिल किंवा मॅन्कोझेब असलेले फंगीसायड्स वापरा, हवेचा प्रवाह सुधारा, संक्रमित पाने काढा आणि चांगली वायुवीजन सुनिश्चित करा."
      },
      {
        name: "लीफ स्पॉट",
        description: "पानांवर गोलाकार तपकिरी डाग जे पाने गळण्यास कारणीभूत होऊ शकतात.",
        remedy: "फंगिसायडल स्प्रे वापरा, पडलेली पाने काढा, हवेचा प्रवाह सुधारा आणि योग्य पाणी देण्याच्या पद्धती राखा."
      }
    ]
  };

  const currentDiseases = diseases[language];

  return (
    <div className="page">
      <h1 className="page-title">
        {language === 'en' ? 'Common Tomato Diseases' : 'सामान्य टोमॅटो रोग'}
      </h1>
      
      <div className="disease-list">
        {currentDiseases.map((disease, index) => (
          <div key={index} className="disease-card">
            <h3 className="disease-name">{disease.name}</h3>
            <p className="disease-description">{disease.description}</p>
            <div className="disease-remedy">
              <strong>{language === 'en' ? 'Remedy:' : 'उपाय:'}</strong> {disease.remedy}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiseaseInfo;
