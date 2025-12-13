from PIL import Image
import math
import os

def process_and_save_logo(input_path, output_path):
    try:
        if not os.path.exists(input_path):
            print(f"Error: Input file not found at {input_path}")
            return

        img = Image.open(input_path)
        img = img.convert("RGBA")
        
        # 1. Resize/Upscale (Optional, but good for quality)
        # Assuming the generated image is decent size, let's keep it or 2x it.
        # Generated images are usually 1024x1024. That's plenty.
        # But let's follow the user's desire for "3x" size from before just to be safe, 
        # or at least ensure it's high res.
        
        width, height = img.size
        print(f"Original size: {width}x{height}")
        
        # 2. Remove Background (Professional Masking)
        datas = img.getdata()
        
        new_data = []
        for item in datas:
            # item is (R, G, B, A)
            r, g, b, a = item
            
            # Simple threshold for black background removal
            # Since the prompt asked for "solid black background", this should be effective.
            
            # Calculate luminance/distance from black
            distance = math.sqrt(r**2 + g**2 + b**2)
            
            # Thresholds
            if distance < 30:
                # Almost pure black -> Transparent
                new_data.append((0, 0, 0, 0))
            elif distance < 100:
                # Dark gray -> Semi-transparent edges (anti-aliasing)
                # alpha scales from 0 to 255
                alpha = int((distance - 30) / (100 - 30) * 255)
                # Keep the color but fade it out
                new_data.append((r, g, b, alpha))
            else:
                # Keep pixel
                new_data.append(item)
                
        img.putdata(new_data)
        
        # 3. Save
        img.save(output_path, "PNG")
        print(f"Successfully processed and saved logo to {output_path}")
        
    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    # Path to the generated artifact (I need to use the one from the tool output)
    input_file = "/Users/succ/.gemini/antigravity/brain/63f905e0-acd4-40e7-bdb2-dec0fb060c20/sungat_logo_new_1765596963498.png"
    output_file = "public/sungat-logo.png"
    
    process_and_save_logo(input_file, output_file)
