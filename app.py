from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import os
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)

# Hyderabad crop model: loaded once, reused for predictions
_crop_model = None
_feature_medians = None
_CSV_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hyderabad_crop_data.csv")

FEATURE_COLS = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
LABEL_COL = "label"


def _load_and_train_model():
    """Load hyderabad_crop_data.csv and train Random Forest for crop prediction."""
    global _crop_model, _feature_medians
    if _crop_model is not None:
        return
    if not os.path.isfile(_CSV_PATH):
        raise FileNotFoundError(f"Hyderabad crop dataset not found: {_CSV_PATH}")
    
    df = pd.read_csv(_CSV_PATH)
    print(f"Dataset loaded: {len(df)} rows")
    print(f"Crops in dataset: {df[LABEL_COL].value_counts().to_dict() if LABEL_COL in df.columns else 'Not found'}")
    
    label_col = LABEL_COL if LABEL_COL in df.columns else "crop"
    available = [c for c in FEATURE_COLS if c in df.columns]
    
    if not available or label_col not in df.columns:
        raise ValueError(f"CSV must contain at least one of {FEATURE_COLS} and '{label_col}'")
    
    X = df[available].fillna(df[available].median())
    y = df[label_col].astype(str).str.strip()
    
    _feature_medians = X.median().to_dict()
    _crop_model = RandomForestClassifier(n_estimators=200, random_state=42, max_depth=10)
    _crop_model.fit(X, y)
    
    # Store column order and feature names used at fit time for prediction
    _crop_model._feature_cols = available
    _crop_model._classes_list = list(_crop_model.classes_)
    
    print(f"✅ Model trained successfully!")
    print(f"   Classes: {_crop_model._classes_list}")
    print(f"   Features: {available}")


def _predict_crop(n=None, p=None, k=None, temperature=None, humidity=None, ph=None, rainfall=None):
    """Predict crop from N/P/K and weather-like features. Missing values use CSV medians."""
    _load_and_train_model()
    med = _feature_medians
    cols = getattr(_crop_model, "_feature_cols", FEATURE_COLS)
    val = {
        "N": float(n) if n is not None else med.get("N", 50),
        "P": float(p) if p is not None else med.get("P", 40),
        "K": float(k) if k is not None else med.get("K", 42),
        "temperature": float(temperature) if temperature is not None else med.get("temperature", 27),
        "humidity": float(humidity) if humidity is not None else med.get("humidity", 70),
        "ph": float(ph) if ph is not None else med.get("ph", 6.8),
        "rainfall": float(rainfall) if rainfall is not None else med.get("rainfall", 500),
    }
    row = [val[c] for c in cols]
    X = pd.DataFrame([row], columns=cols)
    pred = _crop_model.predict(X)
    return str(pred[0]).strip()


# API endpoint for crop prediction (Hyderabad dataset + Random Forest)
@app.route('/predict', methods=['POST'])
def predict():
    try:
        _load_and_train_model()
        
        data = request.json
        
        # Extract feature values with defaults
        features_dict = {
            "N": float(data.get('N', 50)),
            "P": float(data.get('P', 40)),
            "K": float(data.get('K', 42)),
            "temperature": float(data.get('temperature', 27)),
            "humidity": float(data.get('humidity', 60)),
            "ph": float(data.get('ph', 6.8)),
            "rainfall": float(data.get('rainfall', 500))
        }
        
        # Get feature columns used during training
        cols = getattr(_crop_model, "_feature_cols", FEATURE_COLS)
        
        # Create feature array in the correct order
        X = [[features_dict[col] for col in cols]]
        
        # Get probabilities for ALL crops
        probabilities = _crop_model.predict_proba(X)[0]
        classes = _crop_model.classes_
        
        # Sort by confidence and get top 3
        sorted_indices = np.argsort(probabilities)[::-1][:3]
        
        recommendations = []
        for idx in sorted_indices:
            confidence = float(probabilities[idx]) * 100
            if confidence > 0:  # Only include crops with positive probability
                recommendations.append({
                    "crop": str(classes[idx]),
                    "confidence": round(confidence, 1)
                })
        
        # Ensure we always have at least 1 recommendation
        if not recommendations and len(classes) > 0:
            recommendations = [{
                "crop": str(classes[0]),
                "confidence": round(float(probabilities[0]) * 100, 1)
            }]
        
        print(f"Prediction made: {recommendations}")
        
        return jsonify({
            'recommendations': recommendations,
            'message': 'Success'
        }), 200
    
    except Exception as e:
        print(f"Error in /predict: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'error': str(e),
            'recommendations': []
        }), 400


if __name__ == '__main__':
    app.run(debug=True, port=5000)