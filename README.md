# Car Price Predictor

A professional React frontend for a car price prediction system using AI/ML.

## Features

- 🚗 **Car Price Prediction**: Get accurate estimates using AI model
- 🎨 **Professional UI**: Clean, modern, and responsive design
- 📱 **Mobile Friendly**: Works perfectly on all devices
- ⚡ **Real-time Validation**: Form validation and error handling
- 🎯 **User Experience**: Intuitive interface with loading states

## Tech Stack

- **Frontend**: React.js
- **Backend**: Flask (Python)
- **ML Model**: XGBoost
- **Styling**: CSS3 with modern design patterns

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python 3.7+
- Flask
- Required Python packages (see backend requirements)

### Installation

1. **Start the Backend (Flask Server)**
   ```bash
   # Navigate to the main project directory
   cd /path/to/your/project
   
   # Install Python dependencies (if not already installed)
   pip install flask flask-cors pandas scikit-learn xgboost
   
   # Run the Flask server
   python miniproflask.py
   ```
   The backend will start on `http://127.0.0.1:5000`

2. **Start the Frontend (React App)**
   ```bash
   # Navigate to the React app directory
   cd my-app
   
   # Install dependencies (if not already installed)
   npm install
   
   # Start the development server
   npm start
   ```
   The frontend will start on `http://localhost:3000`

## Usage

1. Open your browser and go to `http://localhost:3000`
2. Fill in the car details:
   - Manufacturing Year
   - Current Price (in Lakhs)
   - Kilometers Driven
   - Fuel Type
   - Seller Type
   - Transmission
   - Number of Previous Owners
3. Click "Predict Price" to get the AI-powered estimate
4. View the predicted selling price in the result section

## Project Structure

```
minipro/
├── car_data.xls              # Dataset file
├── miniprocode.py            # ML model training script
├── miniproflask.py           # Flask backend API
└── my-app/                   # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── miniprofe.jsx # Main prediction component
    │   │   └── miniprofe.css # Component styles
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## Features Explained

### Professional Design
- Clean, modern interface with gradient background
- Responsive grid layout
- Professional color scheme
- Smooth animations and transitions

### User Experience
- Form validation with helpful error messages
- Loading states during prediction
- Reset functionality
- Clear result display with currency formatting

### Technical Features
- RESTful API integration
- Error handling for network issues
- Responsive design for all screen sizes
- Accessibility features

## API Endpoints

- **POST** `/predict` - Get car price prediction
  - Request body: JSON with car details
  - Response: JSON with predicted price

## Contributing

Feel free to enhance the UI or add new features. The code is well-structured and documented for easy modification.

## License

This project is for educational purposes.
