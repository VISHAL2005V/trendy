from PIL import Image
from config import IMAGE_SIZE

def preprocess_image(image_path):
    """
    Load image and resize to fixed size for model input.
    """
    img = Image.open(image_path).convert("RGBA")
    img = img.resize(IMAGE_SIZE)
    return img
