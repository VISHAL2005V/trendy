from PIL import Image
import numpy as np

from config import IMAGE_SIZE  # Example: IMAGE_SIZE = (256, 256)

def preprocess_image(user_path, product_path):
    """
    Load and preprocess user and product images.
    Returns: user_rgb, product_rgb, alpha_mask
    """
    # Load images in RGBA
    user_img = Image.open(user_path).convert("RGBA").resize(IMAGE_SIZE)
    product_img = Image.open(product_path).convert("RGBA").resize(IMAGE_SIZE)

    user_np = np.array(user_img)
    product_np = np.array(product_img)

    # Separate RGB and alpha channels
    user_rgb = user_np[..., :3].astype(np.float32)
    product_rgb = product_np[..., :3].astype(np.float32)
    alpha_mask = product_np[..., 3:] / 255.0  # (H,W,1) normalized

    # Ensure alpha mask has 3 channels for broadcasting
    if alpha_mask.shape[2] == 1:
        alpha_mask = np.repeat(alpha_mask, 3, axis=2)

    return user_rgb, product_rgb, alpha_mask

def postprocess(user_rgb, product_rgb, alpha_mask, output_path):
    """
    Alpha blending of product on user image and save result.
    """
    # Ensure shapes match
    h, w, c = user_rgb.shape
    if alpha_mask.shape != (h, w, c):
        alpha_mask = np.resize(alpha_mask, (h, w, c))

    # Blend images
    blended = (alpha_mask * product_rgb + (1 - alpha_mask) * user_rgb).astype(np.uint8)
    blended_img = Image.fromarray(blended)
    blended_img.save(output_path, "PNG")

def run_virtual_tryon(user_path, product_path, output_path):
    """
    Full virtual try-on pipeline.
    """
    user_rgb, product_rgb, alpha_mask = preprocess_image(user_path, product_path)
    postprocess(user_rgb, product_rgb, alpha_mask, output_path)
