// import { useState } from "react";
// import "./miniprofe.css";

// function Pra() {
//   const userDetails = "http://127.0.0.1:5000/predict";

//   const [formData, setFormData] = useState({
//     Year: "",
//     Present_Price: "",
//     Kms_Driven: "",
//     Fuel_Type: "",
//     Seller_Type: "",
//     Transmission: "",
//     Owner: ""
//   });
  
//   const [pred, setPred] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [showResult, setShowResult] = useState(false);

//   const backgroundStyle = {
//     position: 'fixed',
//     top: 0,
//     left: 0,
//     width: '100vw',
//     height: '100vh',
//     minWidth: '100vw',
//     minHeight: '100vh',
//     zIndex: 0,
//     background: "url('/images/StockCake-Car Dealership Interior_1753000338.jpg') center center / cover no-repeat fixed",
//     //background: "url('/images/StockCake-Car Dealership Interior_1753000338.jpg') center center / cover no-repeat fixed",
//     pointerEvents: 'none'
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setPred(null);
//     setShowResult(false);

//     // Basic validation
//     const requiredFields = ['Year', 'Present_Price', 'Kms_Driven', 'Fuel_Type', 'Seller_Type', 'Transmission', 'Owner'];
//     const emptyFields = requiredFields.filter(field => !formData[field]);
    
//     if (emptyFields.length > 0) {
//       setError("Please fill in all fields");
//       setLoading(false);
//       return;
//     }

//     const inputData = {
//       Year: Number(formData.Year),
//       Present_Price: Number(formData.Present_Price),
//       Kms_Driven: Number(formData.Kms_Driven),
//       Fuel_Type: formData.Fuel_Type,
//       Seller_Type: formData.Seller_Type,
//       Transmission: formData.Transmission,
//       Owner: Number(formData.Owner),
//     };

//     try {
//       const response = await fetch(userDetails, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(inputData),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setPred(data.Predicted_Price);
//       setShowResult(true);
//     } catch (error) {
//       console.error("Fetch error:", error);
//       setError("Failed to get prediction. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       Year: "",
//       Present_Price: "",
//       Kms_Driven: "",
//       Fuel_Type: "",
//       Seller_Type: "",
//       Transmission: "",
//       Owner: ""
//     });
//     setPred(null);
//     setError("");
//     setShowResult(false);
//   };

//   return (
//     <>
//       <div style={backgroundStyle}></div>
//       <div className="car-prediction-container" style={{position: 'relative', zIndex: 1}}>
//         <div className="header">
//           <h1>CAR PRICE PREDICTION</h1>
//         </div>

//         <div className="main-content">
//           <div className="form-section">
//             <h2>Vehicle Information</h2>
//             <form onSubmit={handleSubmit} className="prediction-form">
//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="Year">Manufacturing Year</label>
//                   <input
//                     type="number"
//                     id="Year"
//                     name="Year"
//                     value={formData.Year}
//                     onChange={handleInputChange}
//                     placeholder="e.g., 2018"
//                     min="1990"
//                     max="2024"
//                     required
//                   />
//                 </div>
                
//                 <div className="form-group">
//                   <label htmlFor="Present_Price">Current Price (Lakhs)</label>
//                   <input
//                     type="number"
//                     id="Present_Price"
//                     name="Present_Price"
//                     value={formData.Present_Price}
//                     onChange={handleInputChange}
//                     placeholder="e.g., 5.5"
//                     step="0.1"
//                     min="0"
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="Kms_Driven">Kilometers Driven</label>
//                   <input
//                     type="number"
//                     id="Kms_Driven"
//                     name="Kms_Driven"
//                     value={formData.Kms_Driven}
//                     onChange={handleInputChange}
//                     placeholder="e.g., 45000"
//                     min="0"
//                     required
//                   />
//                 </div>
                
//                 <div className="form-group">
//                   <label htmlFor="Fuel_Type">Fuel Type</label>
//                   <select
//                     id="Fuel_Type"
//                     name="Fuel_Type"
//                     value={formData.Fuel_Type}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="">Select Fuel Type</option>
//                     <option value="Petrol">Petrol</option>
//                     <option value="Diesel">Diesel</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="Seller_Type">Seller Type</label>
//                   <select
//                     id="Seller_Type"
//                     name="Seller_Type"
//                     value={formData.Seller_Type}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="">Select Seller Type</option>
//                     <option value="Dealer">Dealer</option>
//                     <option value="Individual">Individual</option>
//                   </select>
//                 </div>
                
//                 <div className="form-group">
//                   <label htmlFor="Transmission">Transmission</label>
//                   <select
//                     id="Transmission"
//                     name="Transmission"
//                     value={formData.Transmission}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="">Select Transmission</option>
//                     <option value="Manual">Manual</option>
//                     <option value="Automatic">Automatic</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="Owner">Number of Previous Owners</label>
//                   <select
//                     id="Owner"
//                     name="Owner"
//                     value={formData.Owner}
//                     onChange={handleInputChange}
//                     required
//                   >
//                     <option value="">Select Owner Count</option>
//                     <option value="0">First Owner</option>
//                     <option value="1">Second Owner</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="button-group">
//                 <button 
//                   type="submit" 
//                   className="submit-btn"
//                   disabled={loading}
//                 >
//                   {loading ? "Analyzing..." : "Get Price Estimate"}
//                 </button>
//                 <button 
//                   type="button" 
//                   className="reset-btn"
//                   onClick={resetForm}
//                 >
//                   Clear Form
//                 </button>
//               </div>
//             </form>
//           </div>

//           {showResult && (
//             <div className="result-section">
//               {error && (
//                 <div className="error-message">
//                   <span>⚠️ {error}</span>
//                 </div>
//               )}
              
//               {pred !== null && (
//                 <div className="prediction-result">
//                   <h3>Estimated Market Value</h3>
//                   <div className="price-display">
//                     <span className="currency">₹</span>
//                     <span className="amount">{pred.toFixed(2)}</span>
//                     <span className="unit">Lakhs</span>
//                   </div>
//                   <p className="result-note">
//                     AI-powered valuation based on market data and vehicle specifications
//                   </p>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Pra;
import { useState } from "react";
import "./miniprofe.css";
import ChatComponent from "./ChatComponent.jsx";

function Pra() {
  const userDetails = "http://127.0.0.1:5000/predict";

  const [formData, setFormData] = useState({
    Year: "",
    Present_Price: "",
    Kms_Driven: "",
    Fuel_Type: "",
    Seller_Type: "",
    Transmission: "",
    Owner: ""
  });
  
  const [pred, setPred] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [carDetails, setCarDetails] = useState(null);

  const backgroundStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    minWidth: '100vw',
    minHeight: '100vh',
    zIndex: 0,
    background: "url('/images/StockCake-Car Dealership Interior_1753000338.jpg') center center / cover no-repeat fixed",
    pointerEvents: 'none'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPred(null);
    setShowResult(false);

    // Basic validation
    const requiredFields = ['Year', 'Present_Price', 'Kms_Driven', 'Fuel_Type', 'Seller_Type', 'Transmission', 'Owner'];
    const emptyFields = requiredFields.filter(field => !formData[field]);
    
    if (emptyFields.length > 0) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    const inputData = {
      Year: Number(formData.Year),
      Present_Price: Number(formData.Present_Price),
      Kms_Driven: Number(formData.Kms_Driven),
      Fuel_Type: formData.Fuel_Type,
      Seller_Type: formData.Seller_Type,
      Transmission: formData.Transmission,
      Owner: Number(formData.Owner),
    };

    try {
      const response = await fetch(userDetails, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPred(data.Predicted_Price);
      setShowResult(true);
      setCarDetails(inputData);
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Failed to get prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      Year: "",
      Present_Price: "",
      Kms_Driven: "",
      Fuel_Type: "",
      Seller_Type: "",
      Transmission: "",
      Owner: ""
    });
    setPred(null);
    setError("");
    setShowResult(false);
    setCarDetails(null);
    setShowChat(false);
  };

  // Convert prediction to formatted string
  const formatPrice = (price) => {
    if (price >= 100) {
      return `${(price/100).toFixed(2)} Cr`;  // Convert Lakhs to Crores
    } else {
      return `${price.toFixed(2)} L`;
    }
  };

  return (
    <>
      <div style={backgroundStyle}></div>
      <div className="car-prediction-container" style={{position: 'relative', zIndex: 1}}>
        <div className="header">
          <h1>CAR PRICE PREDICTION</h1>
        </div>

        <div className="main-content">
          <div className="form-section">
            <h2>Vehicle Information</h2>
            <form onSubmit={handleSubmit} className="prediction-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="Year">Manufacturing Year</label>
                  <input
                    type="number"
                    id="Year"
                    name="Year"
                    value={formData.Year}
                    onChange={handleInputChange}
                    placeholder="e.g., 2018"
                    min="1990"
                    max="2025"   // ✅ updated
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="Present_Price">Current Price (Lakhs)</label>
                  <input
                    type="number"
                    id="Present_Price"
                    name="Present_Price"
                    value={formData.Present_Price}
                    onChange={handleInputChange}
                    placeholder="e.g., 5.5"
                    step="0.1"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="Kms_Driven">Kilometers Driven</label>
                  <input
                    type="number"
                    id="Kms_Driven"
                    name="Kms_Driven"
                    value={formData.Kms_Driven}
                    onChange={handleInputChange}
                    placeholder="e.g., 45000"
                    min="0"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="Fuel_Type">Fuel Type</label>
                  <select
                    id="Fuel_Type"
                    name="Fuel_Type"
                    value={formData.Fuel_Type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Fuel Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="Seller_Type">Seller Type</label>
                  <select
                    id="Seller_Type"
                    name="Seller_Type"
                    value={formData.Seller_Type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Seller Type</option>
                    <option value="Dealer">Dealer</option>
                    <option value="Individual">Individual</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="Transmission">Transmission</label>
                  <select
                    id="Transmission"
                    name="Transmission"
                    value={formData.Transmission}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Transmission</option>
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="Owner">Number of Previous Owners</label>
                  <select
                    id="Owner"
                    name="Owner"
                    value={formData.Owner}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Owner Count</option>
                    <option value="0">First Owner</option>
                    <option value="1">Second Owner</option>
              
                  </select>
                </div>
              </div>

              <div className="button-group">
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? "Analyzing..." : "Get Price Estimate"}
                </button>
                <button 
                  type="button" 
                  className="reset-btn"
                  onClick={resetForm}
                >
                  Clear Form
                </button>
              </div>
            </form>
          </div>

          {showResult && (
            <div className="result-section">
              {error && (
                <div className="error-message">
                  <span>⚠️ {error}</span>
                </div>
              )}
              
              {pred !== null && (
                <div className="prediction-result">
                  <h3>Estimated Market Value</h3>
                  <div className="price-display">
                    <span className="currency">₹</span>
                    <span className="amount">{formatPrice(pred)}</span>
                  </div>
                  <p className="result-note">
                    AI-powered valuation based on market data and vehicle specifications
                  </p>
                  <button 
                    className="chat-btn"
                    onClick={() => setShowChat(true)}
                  >
                    💬 Chat with AI Assistant
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <ChatComponent 
        carDetails={carDetails}
        isVisible={showChat}
        onClose={() => setShowChat(false)}
      />
    </>
  );
}

export default Pra;
