# Cloudinary Integration — AstrumPropel

Cloudinary stores uploaded images and videos. MongoDB (`media` collection) stores URLs, `publicId`, folder, dimensions, file size, format, and `altText`.

## Environment Variables
```env
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=""
```
Never expose `CLOUDINARY_API_SECRET` in frontend code.

## Folder Taxonomy
- `astrumpropel/logo`
- `astrumpropel/homepage`
- `astrumpropel/about`
- `astrumpropel/services/ai`
- `astrumpropel/services/robotics`
- `astrumpropel/services/pcb`
- `astrumpropel/projects`
- `astrumpropel/blog`
- `astrumpropel/banners`

## Signed Upload Flow
1. Authenticated Admin selects a folder and file in `/admin` → **Cloudinary Media**.
2. Frontend calls `POST /api/media/signature` with `{ folder }`.
3. NestJS signs `{ timestamp, folder }` using `CLOUDINARY_API_SECRET`.
4. Browser uploads directly to `https://api.cloudinary.com/v1_1/<cloudName>/auto/upload`.
5. Frontend persists the returned metadata via `POST /api/media`.
6. Deletion (`DELETE /api/media/:id`) destroys the remote Cloudinary asset and removes the MongoDB record.
