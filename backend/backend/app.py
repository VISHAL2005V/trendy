from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
import os
from utils.run_tryon import run_virtual_tryon
from config import UPLOAD_FOLDER_USER, UPLOAD_FOLDER_PRODUCT, RESULT_FOLDER

app = Flask(__name__)
CORS(app)

# Ensure folders exist
os.makedirs(UPLOAD_FOLDER_USER, exist_ok=True)
os.makedirs(UPLOAD_FOLDER_PRODUCT, exist_ok=True)
os.makedirs(RESULT_FOLDER, exist_ok=True)

@app.route("/")
def home():
    return jsonify({"message": "Virtual Try-On Backend Running!"})

@app.route("/tryon", methods=["POST"])
def tryon():
    if "user_image" not in request.files or "product_image" not in request.files:
        return jsonify({"error": "Both user_image and product_image are required"}), 400

    user_file = request.files["user_image"]
    product_file = request.files["product_image"]

    user_path = os.path.join(UPLOAD_FOLDER_USER, user_file.filename)
    product_path = os.path.join(UPLOAD_FOLDER_PRODUCT, product_file.filename)

    user_file.save(user_path)
    product_file.save(product_path)

    output_path = os.path.join(RESULT_FOLDER, "result.png")

    # Run virtual try-on
    run_virtual_tryon(user_path, product_path, output_path)

    return send_file(output_path, mimetype="image/png")

if __name__ == "__main__":
    app.run(debug=True)
