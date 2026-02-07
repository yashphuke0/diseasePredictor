import React, { useState, useEffect } from 'react';
import { predictDiseaseAPI, checkAPIHealth } from '../utils/modelLoaderAPI';

const Predict = ({ language, uploadedImage, onBack, onNewScan }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [apiAvailable, setApiAvailable] = useState(null);

  const texts = {
    en: {
      title: "Disease Analysis",
      analyzing: "Analyzing...",
      identifying: "Identifying disease...",
      result: "Analysis Result",
      confidence: "Confidence",
      about: "About",
      remedies: "Treatment",
      prevention: "Prevention",
      tryAgain: "Scan Another Plant",
      back: "Back"
    },
    mr: {
      title: "रोग विश्लेषण",
      analyzing: "विश्लेषण करत आहे...",
      identifying: "रोग ओळखत आहे...",
      result: "विश्लेषण परिणाम",
      confidence: "आत्मविश्वास",
      about: "माहिती",
      remedies: "उपचार",
      prevention: "प्रतिबंध",
      tryAgain: "दुसरी वनस्पती स्कॅन करा",
      back: "मागे"
    }
  };

  const currentTexts = texts[language];

  // Tomato disease data with remedies
  const diseaseData = {
    en: {
      "Tomato Early blight leaf": {
        about: "Early blight is a fungal disease caused by Alternaria solani. It appears as dark brown spots with concentric rings on lower leaves, eventually causing leaf yellowing and defoliation.",
        remedies: [
          "Apply fungicides containing chlorothalonil or mancozeb",
          "Remove and destroy infected leaves",
          "Apply treatments every 7-10 days during growing season",
          "Use copper-based fungicides as preventive measure"
        ],
        prevention: [
          "Practice crop rotation",
          "Avoid overhead watering",
          "Maintain proper plant spacing for air circulation",
          "Remove plant debris at end of season"
        ]
      },
      "Tomato Septoria leaf spot": {
        about: "Septoria leaf spot is caused by the fungus Septoria lycopersici. It creates small, circular spots with dark borders and gray centers on leaves.",
        remedies: [
          "Apply fungicides with mancozeb or chlorothalonil",
          "Remove infected leaves immediately",
          "Apply treatments every 7-14 days",
          "Ensure good air circulation around plants"
        ],
        prevention: [
          "Water at base of plants, not on leaves",
          "Use drip irrigation",
          "Remove lower leaves that touch the ground",
          "Practice crop rotation"
        ]
      },
      "Tomato Healthy Leaf": {
        about: "Your tomato leaf appears healthy with no visible signs of disease or pest damage. Continue monitoring and maintaining good plant care practices.",
        remedies: [
          "Continue regular care and monitoring",
          "Maintain proper watering schedule",
          "Apply balanced fertilization",
          "Regular inspection for early disease signs"
        ],
        prevention: [
          "Continue preventive care practices",
          "Monitor for early disease signs",
          "Maintain proper plant hygiene",
          "Regular inspection and maintenance"
        ]
      },
      "Tomato Leaf Bacterial Spot": {
        about: "Bacterial spot is caused by Xanthomonas species. It appears as small, dark, water-soaked spots on leaves that may have yellow halos.",
        remedies: [
          "Apply copper-based bactericides",
          "Remove and destroy infected plant material",
          "Apply treatments every 7-10 days",
          "Use fixed copper products"
        ],
        prevention: [
          "Use disease-free seeds and transplants",
          "Avoid working with wet plants",
          "Sterilize tools between uses",
          "Practice crop rotation"
        ]
      },
      "Tomato Leaf Late Blight": {
        about: "Late blight is a serious fungal disease caused by Phytophthora infestans. It causes large, dark, water-soaked lesions on leaves and can quickly destroy entire plants.",
        remedies: [
          "Apply fungicides containing chlorothalonil or mancozeb immediately",
          "Remove and destroy infected plants",
          "Apply treatments every 5-7 days in wet conditions",
          "Use systemic fungicides for severe cases"
        ],
        prevention: [
          "Plant resistant varieties",
          "Avoid overhead watering",
          "Ensure good air circulation",
          "Remove volunteer plants and debris"
        ]
      },
      "Tomato Leaf Mosaic Virus": {
        about: "Mosaic virus causes mottled, distorted leaves with yellow and green patterns. It can significantly reduce plant growth and fruit production.",
        remedies: [
          "Remove and destroy infected plants immediately",
          "Control aphid populations (virus vectors)",
          "No cure for infected plants - prevention is key",
          "Use virus-free seeds and transplants"
        ],
        prevention: [
          "Use certified disease-free seeds",
          "Control aphids and other insect vectors",
          "Avoid handling plants when wet",
          "Disinfect tools between uses"
        ]
      },
      "Tomato Leaf Yellow Virus": {
        about: "Yellow leaf curl virus causes leaves to curl upward and turn yellow. It's transmitted by whiteflies and can severely stunt plant growth.",
        remedies: [
          "Remove and destroy infected plants",
          "Control whitefly populations with insecticides",
          "Use reflective mulches to deter whiteflies",
          "Apply systemic insecticides if necessary"
        ],
        prevention: [
          "Use virus-free transplants",
          "Control whitefly populations early",
          "Use row covers to protect young plants",
          "Remove weeds that host whiteflies"
        ]
      },
      "Tomato Mold Leaf": {
        about: "Leaf mold is caused by the fungus Passalora fulva. It appears as yellow spots on upper leaf surfaces with grayish-brown mold on the underside.",
        remedies: [
          "Apply fungicides containing chlorothalonil or mancozeb",
          "Improve air circulation",
          "Remove infected leaves",
          "Apply treatments every 7-10 days"
        ],
        prevention: [
          "Maintain proper plant spacing",
          "Avoid overhead watering",
          "Use drip irrigation",
          "Ensure good ventilation in greenhouses"
        ]
      },
      "Tomato Spider Mite": {
        about: "Spider mites are tiny pests that feed on plant sap, causing stippling, yellowing, and webbing on leaves. Severe infestations can kill plants.",
        remedies: [
          "Apply miticides or insecticidal soaps",
          "Spray with water to dislodge mites",
          "Use neem oil or horticultural oils",
          "Apply treatments every 5-7 days until controlled"
        ],
        prevention: [
          "Maintain adequate humidity levels",
          "Regularly inspect plants for early signs",
          "Remove heavily infested leaves",
          "Avoid over-fertilization with nitrogen"
        ]
      },
      "Tomato Target Spot": {
        about: "Target spot is caused by the fungus Corynespora cassiicola. It creates circular spots with concentric rings (target-like appearance) on leaves.",
        remedies: [
          "Apply fungicides containing chlorothalonil or azoxystrobin",
          "Remove infected leaves",
          "Apply treatments every 7-10 days",
          "Ensure good air circulation"
        ],
        prevention: [
          "Practice crop rotation",
          "Avoid overhead watering",
          "Maintain proper plant spacing",
          "Remove plant debris at end of season"
        ]
      }
    },
    mr: {
      "Tomato Early blight leaf": {
        about: "अर्ली ब्लाइट हा Alternaria solani या बुरशीमुळे होणारा रोग आहे. खालच्या पानांवर केंद्रित रिंगसह गडद तपकिरी डाग दिसतात.",
        remedies: [
          "क्लोरोथॅलोनिल किंवा मॅन्कोझेब असलेले फंगीसायड्स वापरा",
          "संक्रमित पाने काढून नष्ट करा",
          "वाढीच्या हंगामात दर 7-10 दिवसांनी उपचार करा",
          "निवारक उपाय म्हणून तांब्याच्या आधारावर फंगीसायड्स वापरा"
        ],
        prevention: [
          "पीक फेरफार करा",
          "वरून पाणी देणे टाळा",
          "हवेच्या प्रवाहासाठी योग्य वनस्पती अंतर राखा",
          "हंगामाच्या शेवटी वनस्पती कचरा काढा"
        ]
      },
      "Tomato Septoria leaf spot": {
        about: "सेप्टोरिया लीफ स्पॉट हा Septoria lycopersici बुरशीमुळे होतो. पानांवर गडद किनारी आणि राखाडी मध्यभागी असलेले लहान, गोलाकार डाग तयार होतात.",
        remedies: [
          "मॅन्कोझेब किंवा क्लोरोथॅलोनिल असलेले फंगीसायड्स वापरा",
          "संक्रमित पाने ताबडतोब काढा",
          "दर 7-14 दिवसांनी उपचार करा",
          "वनस्पतींभोवती चांगला हवेचा प्रवाह सुनिश्चित करा"
        ],
        prevention: [
          "पानांवर नाही तर वनस्पतीच्या पायथ्याशी पाणी द्या",
          "ड्रिप सिंचन वापरा",
          "जमिनीला स्पर्श करणारी खालची पाने काढा",
          "पीक फेरफार करा"
        ]
      },
      "Tomato Healthy Leaf": {
        about: "तुमची टोमॅटोची पाने निरोगी दिसत आहेत, रोग किंवा कीटक नुकसानीची कोणतीही दृश्य चिन्हे नाहीत.",
        remedies: [
          "नियमित काळजी आणि निरीक्षण सुरू ठेवा",
          "योग्य पाणी देण्याचे वेळापत्रक राखा",
          "संतुलित खत देणे लागू करा",
          "प्रारंभिक रोग चिन्हांसाठी नियमित तपासणी"
        ],
        prevention: [
          "निवारक काळजी पद्धती सुरू ठेवा",
          "प्रारंभिक रोग चिन्हांसाठी निरीक्षण करा",
          "योग्य वनस्पती स्वच्छता राखा",
          "नियमित तपासणी आणि देखभाल"
        ]
      },
      "Tomato Leaf Bacterial Spot": {
        about: "बॅक्टेरियल स्पॉट हा Xanthomonas प्रजातीमुळे होतो. पानांवर पिवळ्या हॅलोसह लहान, गडद, पाण्याने भरलेले डाग दिसतात.",
        remedies: [
          "तांब्याच्या आधारावर बॅक्टेरिसायड्स वापरा",
          "संक्रमित वनस्पती सामग्री काढून नष्ट करा",
          "दर 7-10 दिवसांनी उपचार करा",
          "फिक्स्ड कॉपर उत्पादने वापरा"
        ],
        prevention: [
          "रोग-मुक्त बी आणि रोपे वापरा",
          "ओल्या वनस्पतींसह काम करणे टाळा",
          "वापरांमध्ये साधने निर्जंतुकीकरण करा",
          "पीक फेरफार करा"
        ]
      },
      "Tomato Leaf Late Blight": {
        about: "लेट ब्लाइट हा Phytophthora infestans या बुरशीमुळे होणारा गंभीर रोग आहे. पानांवर मोठे, गडद, पाण्याने भरलेले घाव तयार होतात.",
        remedies: [
          "क्लोरोथॅलोनिल किंवा मॅन्कोझेब असलेले फंगीसायड्स ताबडतोब वापरा",
          "संक्रमित वनस्पती काढून नष्ट करा",
          "ओल्या परिस्थितीत दर 5-7 दिवसांनी उपचार करा",
          "गंभीर प्रकरणांसाठी सिस्टेमिक फंगीसायड्स वापरा"
        ],
        prevention: [
          "प्रतिरोधक प्रजाती लावा",
          "वरून पाणी देणे टाळा",
          "चांगला हवेचा प्रवाह सुनिश्चित करा",
          "स्वयंसेवक वनस्पती आणि कचरा काढा"
        ]
      },
      "Tomato Leaf Mosaic Virus": {
        about: "मोझेक व्हायरस पिवळ्या आणि हिरव्या नमुन्यांसह चित्तीदार, विकृत पाने तयार करतो. वनस्पती वाढ आणि फळ उत्पादन लक्षणीयरीत्या कमी करू शकतो.",
        remedies: [
          "संक्रमित वनस्पती ताबडतोब काढून नष्ट करा",
          "एफिड लोकसंख्या नियंत्रित करा (व्हायरस वेक्टर)",
          "संक्रमित वनस्पतींसाठी कोणताही उपचार नाही - प्रतिबंध महत्वाचा आहे",
          "व्हायरस-मुक्त बी आणि रोपे वापरा"
        ],
        prevention: [
          "प्रमाणित रोग-मुक्त बी वापरा",
          "एफिड आणि इतर कीटक वेक्टर नियंत्रित करा",
          "ओले असताना वनस्पती हाताळणे टाळा",
          "वापरांमध्ये साधने निर्जंतुकीकरण करा"
        ]
      },
      "Tomato Leaf Yellow Virus": {
        about: "पिवळा पान वळवणारा व्हायरस पाने वरच्या दिशेने वळवतो आणि पिवळे करतो. हे व्हाइटफ्लायद्वारे प्रसारित होते आणि वनस्पती वाढ गंभीररीत्या कमी करू शकते.",
        remedies: [
          "संक्रमित वनस्पती काढून नष्ट करा",
          "कीटकनाशकांसह व्हाइटफ्लाय लोकसंख्या नियंत्रित करा",
          "व्हाइटफ्लाय टाळण्यासाठी परावर्तक मल्च वापरा",
          "आवश्यक असल्यास सिस्टेमिक कीटकनाशक वापरा"
        ],
        prevention: [
          "व्हायरस-मुक्त रोपे वापरा",
          "व्हाइटफ्लाय लोकसंख्या लवकर नियंत्रित करा",
          "तरुण वनस्पतींचे संरक्षण करण्यासाठी रो कव्हर वापरा",
          "व्हाइटफ्लाय होस्ट करणारे तण काढा"
        ]
      },
      "Tomato Mold Leaf": {
        about: "लीफ मोल्ड हा Passalora fulva बुरशीमुळे होतो. वरच्या पानाच्या पृष्ठभागावर पिवळे डाग आणि खालच्या बाजूला राखाडी-तपकिरी मोल्ड दिसतो.",
        remedies: [
          "क्लोरोथॅलोनिल किंवा मॅन्कोझेब असलेले फंगीसायड्स वापरा",
          "हवेचा प्रवाह सुधारा",
          "संक्रमित पाने काढा",
          "दर 7-10 दिवसांनी उपचार करा"
        ],
        prevention: [
          "योग्य वनस्पती अंतर राखा",
          "वरून पाणी देणे टाळा",
          "ड्रिप सिंचन वापरा",
          "ग्रीनहाऊसमध्ये चांगली वायुवीजन सुनिश्चित करा"
        ]
      },
      "Tomato Spider Mite": {
        about: "स्पायडर माइट्स हे लहान कीटक आहेत जे वनस्पती रसावर जगतात, पानांवर स्टिपलिंग, पिवळेपणा आणि वेबिंग तयार करतात.",
        remedies: [
          "मिटिसायड्स किंवा कीटकनाशक साबण वापरा",
          "माइट्स काढण्यासाठी पाण्याने स्प्रे करा",
          "नीम तेल किंवा बागकाम तेले वापरा",
          "नियंत्रित होईपर्यंत दर 5-7 दिवसांनी उपचार करा"
        ],
        prevention: [
          "पुरेसे आर्द्रता पातळी राखा",
          "प्रारंभिक चिन्हांसाठी नियमितपणे वनस्पती तपासा",
          "जड संक्रमित पाने काढा",
          "नायट्रोजनसह अतिरिक्त खत टाळा"
        ]
      },
      "Tomato Target Spot": {
        about: "टार्गेट स्पॉट हा Corynespora cassiicola बुरशीमुळे होतो. पानांवर केंद्रित रिंगसह (लक्ष्यासारखे दिसणे) गोलाकार डाग तयार करतो.",
        remedies: [
          "क्लोरोथॅलोनिल किंवा अझोक्सिस्ट्रोबिन असलेले फंगीसायड्स वापरा",
          "संक्रमित पाने काढा",
          "दर 7-10 दिवसांनी उपचार करा",
          "चांगला हवेचा प्रवाह सुनिश्चित करा"
        ],
        prevention: [
          "पीक फेरफार करा",
          "वरून पाणी देणे टाळा",
          "योग्य वनस्पती अंतर राखा",
          "हंगामाच्या शेवटी वनस्पती कचरा काढा"
        ]
      }
    }
  };

  // Check API health on component mount
  useEffect(() => {
    const checkAPI = async () => {
      const isAvailable = await checkAPIHealth();
      setApiAvailable(isAvailable);
      if (!isAvailable) {
        setError('Backend API is not running. Please start the backend server:\n\npython backend_api_example.py');
      }
    };
    checkAPI();
  }, []);

  const performPrediction = async () => {
    if (!uploadedImage) return;

    // Check if API is available
    if (apiAvailable === false) {
      setError('Backend API is not running. Please start the backend server:\n\npython backend_api_example.py');
      return;
    }

    setIsLoading(true);
    setPrediction(null);
    setError(null);

    try {
      // Use the backend API to predict
      const result = await predictDiseaseAPI(uploadedImage);
      
      // Get disease data (fallback to English if not available in current language)
      const data = diseaseData[language][result.disease] || diseaseData.en[result.disease];
      
      setPrediction({
        disease: result.disease,
        confidence: result.confidence,
        data: data || {
          about: `${result.disease} detected.`,
          remedies: ["Consult with agricultural expert for specific treatment"],
          prevention: ["Follow general plant care practices"]
        }
      });
    } catch (err) {
      console.error('Prediction error:', err);
      let errorMessage = err.message || 'Failed to analyze image. Please try again.';
      
      // Provide helpful error messages
      if (err.message && err.message.includes('Failed to fetch')) {
        errorMessage = 'Cannot connect to backend API. Please ensure the backend server is running:\n\npython backend_api_example.py';
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Start analysis when component mounts with uploaded image
  useEffect(() => {
    if (uploadedImage && !prediction && !isLoading && !error && apiAvailable !== false) {
      performPrediction();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploadedImage, apiAvailable]);

  return (
    <div className="page predict-page">
      <div className="page-header">
        <button className="back-button" onClick={onBack}>
          ← {currentTexts.back}
        </button>
        <h1 className="page-title">{currentTexts.title}</h1>
      </div>

      {uploadedImage && (
        <div className="uploaded-image-container">
          <img src={uploadedImage} alt="Uploaded" className="uploaded-image" />
        </div>
      )}

      {error && (
        <div className="error-container">
          <div className="error-message">
            <h3>Error</h3>
            <p style={{ whiteSpace: 'pre-line' }}>{error}</p>
            {apiAvailable !== false && (
              <button className="retry-button" onClick={performPrediction}>
                Try Again
              </button>
            )}
            {apiAvailable === false && (
              <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
                <strong>To start the backend:</strong>
                <ol style={{ textAlign: 'left', marginTop: '0.5rem' }}>
                  <li>Open a terminal in the project directory</li>
                  <li>Run: <code>pip install flask flask-cors tensorflow pillow numpy</code></li>
                  <li>Run: <code>python backend_api_example.py</code></li>
                  <li>Refresh this page</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="analysis-container">
          <div className="analysis-animation">
            <div className="analysis-spinner"></div>
            <h2 className="analysis-text">{currentTexts.analyzing}</h2>
            <p className="analysis-subtext">{currentTexts.identifying}</p>
          </div>
        </div>
      )}

      {prediction && !isLoading && (
        <div className="results-container">
          <div className="result-card">
            <h2 className="result-title">{currentTexts.result}</h2>
            <div className="disease-name">{prediction.disease}</div>
            <div className="confidence-badge">
              {currentTexts.confidence}: {prediction.confidence}%
            </div>
          </div>

          <div className="solution-sections">
            <div className="solution-section">
              <h3 className="section-title">{currentTexts.about}</h3>
              <p className="section-content">{prediction.data.about}</p>
            </div>

            <div className="solution-section">
              <h3 className="section-title">{currentTexts.remedies}</h3>
              <ul className="remedy-list">
                {prediction.data.remedies.map((remedy, index) => (
                  <li key={index} className="remedy-item">{remedy}</li>
                ))}
              </ul>
            </div>

            <div className="solution-section">
              <h3 className="section-title">{currentTexts.prevention}</h3>
              <ul className="remedy-list">
                {prediction.data.prevention.map((tip, index) => (
                  <li key={index} className="remedy-item">{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          <button className="scan-button" onClick={onNewScan}>
            {currentTexts.tryAgain}
          </button>
        </div>
      )}
    </div>
  );
};

export default Predict;
