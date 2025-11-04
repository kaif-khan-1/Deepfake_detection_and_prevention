import os
import cv2
import numpy as np
from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array
from werkzeug.utils import secure_filename

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load deepfake detection model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "src", "model", "deepfake_model.h5")
model = None
try:
    # compile=False makes loading older models more permissive
    model = load_model(MODEL_PATH, compile=False)
    print(f"Loaded model from {MODEL_PATH}")
except Exception as e:
    # Keep server running even if model fails to load; endpoints will return an error
    print(f"Error loading model from {MODEL_PATH}: {e}")

# Configure upload settings
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
ALLOWED_EXTENSIONS = {"png", "avif", "jpg", "jpeg", "mp4"}
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

def allowed_file(filename):
    """Check if the file extension is allowed"""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

def predict_image(image_path):
    """Predict if the image is real or fake"""
    img = cv2.imread(image_path)
    img = cv2.resize(img, (224, 224))
    img = img_to_array(img) / 255.0
    img = np.expand_dims(img, axis=0)
    prediction = model.predict(img)[0][0]
    return {"result": "Fake" if prediction > 0.5 else "Real", "confidence": float(prediction)}

def predict_video(video_path):
    """Analyze the video frame by frame"""
    cap = cv2.VideoCapture(video_path)
    frame_count, fake_count = 0, 0
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        frame_count += 1
        img = cv2.resize(frame, (224, 224))
        img = img_to_array(img) / 255.0
        img = np.expand_dims(img, axis=0)
        prediction = model.predict(img)[0][0]
        if prediction > 0.5:
            fake_count += 1
    cap.release()
    # Avoid division by zero if video has no frames
    percentage_fake = (fake_count / frame_count) * 100 if frame_count else 0
    return {
        "result": f"{percentage_fake:.2f}% of the video is fake",
        "percentage": float(percentage_fake)
    }

@app.route("/api/analyze/image", methods=["POST"])
def analyze_image():
    if model is None:
        return jsonify({"error": "Model not loaded on server"}), 500
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    if file.filename == "" or not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type"}), 400
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
    file.save(filepath)
    try:
        result = predict_image(filepath)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if os.path.exists(filepath):
            os.remove(filepath)

@app.route("/api/analyze/video", methods=["POST"])
def analyze_video():
    if model is None:
        return jsonify({"error": "Model not loaded on server"}), 500
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    if file.filename == "" or not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type"}), 400
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
    file.save(filepath)
    try:
        result = predict_video(filepath)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if os.path.exists(filepath):
            os.remove(filepath)

@app.route("/api/status", methods=["GET"])
def status():
    return jsonify({"status": "online"})


@app.route("/", methods=["GET"])
def index():
    """Root index - lists available API endpoints"""
    return jsonify({
        "service": "deepfake-detection-backend",
        "status": "online",
        "endpoints": [
            "/api/status",
            "/api/analyze/image (POST, form field 'file')",
            "/api/analyze/video (POST, form field 'file')"
        ]
    })


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Not Found", "message": "The requested URL was not found on the server."}), 404

if __name__ == "__main__":
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    app.run(debug=True, port=5000)