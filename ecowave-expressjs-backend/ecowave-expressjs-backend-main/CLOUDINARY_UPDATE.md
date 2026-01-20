# Cloudinary Upload Update - Interior Design Service

## Changes Made

Updated the `/api/services` endpoint to store uploaded images in **Cloudinary** instead of local filesystem.

### Modified File

- `src/modules/interior-design-service/interior-design-service.controller.ts`

### What Changed

#### 1. Added Cloudinary Upload Import

```typescript
import { uploadToCloudinary } from "../../middleware/upload";
```

#### 2. Updated Image Processing in All Handlers

**CREATE Handler (`POST /api/services`)**

- Hero images now uploaded to Cloudinary folder: `ecoweb/interior-design-service`
- Project images uploaded to same folder
- Design pattern images (2 required) uploaded to same folder
- All image fields now store Cloudinary `secure_url` instead of local `/uploads/...` paths

**PATCH Handlers (Update Service)**

- Same logic applied to both PATCH endpoints
- Updates maintain Cloudinary uploads for consistency

### Image Upload Flow

Before:

```
Client uploads → Multer memoryStorage → Local path assigned → Validation → Save to DB
                                      (file.filename used)
```

After:

```
Client uploads → Multer memoryStorage → Upload to Cloudinary → secure_url assigned → Validation → Save to DB
                                      (file.buffer used)
```

### Cloudinary Folder Structure

All images stored in: `ecoweb/interior-design-service/`

### Error Handling

- Each upload wrapped in try-catch
- Failures logged to console
- Processing continues if individual uploads fail (validation may catch missing required images)

### Testing Recommendations

1. **Test POST /api/services** with form-data containing:

   - `hero[image]` - single file
   - `projects[0][image]`, `projects[1][image]`, etc. - project images
   - `designPattern[images][]` - 2 files (array notation)

2. **Verify Cloudinary Dashboard**

   - Check `ecoweb/interior-design-service` folder
   - Confirm images uploaded successfully

3. **Check Database**
   - Image fields should contain full Cloudinary URLs (https://res.cloudinary.com/...)
   - Not local paths (/uploads/...)

### Environment Requirements

Ensure these are set in your environment:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Notes

- Multer still uses `memoryStorage()` (no change needed)
- File buffers uploaded directly to Cloudinary
- No local filesystem writes
- Existing `/api/uploads` static route still works for legacy data
