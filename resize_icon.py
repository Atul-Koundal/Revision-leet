from PIL import Image
import os

# Path to your original icon (replace with your actual filename if different)
original_icon = "goal.png"  

# Make sure icons folder exists
if not os.path.exists("icons"):
    os.makedirs("icons")

# Open original image
img = Image.open(original_icon)

# Sizes we need for Chrome extension
sizes = [16, 48, 128]

# Generate resized icons
for size in sizes:
    resized = img.resize((size, size), Image.LANCZOS)
    resized.save(f"icons/icon{size}.png")

print("✅ Done! Saved in 'icons/' folder")
