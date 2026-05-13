# How to Get Product Images from IndiaMART

## Option 1: Download from IndiaMART (Recommended)

### Step 1: Find the Images
Go to: https://www.indiamart.com/shailja-industries/photos.html

Or search for similar copper sulphate suppliers for reference images:
- Copper Sulfate Stone
- Copper Sulphate Crystals  
- Copper Sulphate Granules
- Copper Sulphates Powder

### Step 2: Save Images
1. Right-click on each product image
2. Select "Save image as..."
3. Choose location: `Desktop/Factory/frontend/src/assets/products/`
4. Name files exactly as:
   - `copper-sulfate-stone.jpg`
   - `copper-sulphate-crystals.jpg`
   - `copper-sulphate-granules.jpg`
   - `copper-sulphates-powder.jpg`

## Option 2: Screenshot & Crop

If direct download doesn't work:
1. Take screenshots of product images
2. Crop to 600x400 pixels using:
   - Windows Paint
   - Online tool: https://imageresizer.com
3. Save as JPG with the names above

## Option 3: Use Stock Photos

If you don't have photos yet, use temporary placeholders:
- Search Google Images for "copper sulphate stone"
- Download free high-res images
- Save with correct filenames

## File Naming (IMPORTANT)

Your files MUST be named exactly:
```
copper-sulfate-stone.jpg
copper-sulphate-crystals.jpg
copper-sulphate-granules.jpg
copper-sulphates-powder.jpg
```

**Note:** Spelling matters! Use:
- "sulfate" (first one, US spelling)
- "sulphate" (rest, British spelling) - same as your IndiaMART names

## Folder Path

Place all 4 images in:
```
c:\Users\NIRDHAR SAMDANI\Desktop\Factory\frontend\src\assets\products\
```

## Test After Adding

1. Run: `npm run dev` from frontend folder
2. Go to: http://localhost:5173
3. You should see the carousel with your images!

---
**Troubleshooting:**
- Images not showing? Check file names match exactly
- Wrong image? Clear browser cache (Ctrl+Shift+Delete)
- Still missing? Check browser console for errors (F12)
