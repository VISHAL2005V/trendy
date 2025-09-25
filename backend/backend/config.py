import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

UPLOAD_FOLDER_USER = os.path.join(BASE_DIR, "uploads/user")
UPLOAD_FOLDER_PRODUCT = os.path.join(BASE_DIR, "uploads/product")
RESULT_FOLDER = os.path.join(BASE_DIR, "results/output")

IMAGE_SIZE = (256, 256)  # resize for preprocessing
