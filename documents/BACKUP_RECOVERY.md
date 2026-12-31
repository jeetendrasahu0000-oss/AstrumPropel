# Backup & Recovery — AstrumPropel (MongoDB)

## Local / Self-Hosted Backup (`mongodump`)
```bash
mongodump --uri="mongodb://127.0.0.1:27017/astrumpropel" --out="./backups/astrumpropel-$(Get-Date -Format 'yyyyMMdd')"
```

## Restore (`mongorestore`)
```bash
mongorestore --uri="mongodb://127.0.0.1:27017/astrumpropel" --drop "./backups/<backup-folder>/astrumpropel"
```

## Cloudinary Assets
- Cloudinary maintains remote originals for all uploaded images and videos.
- Keep regular MongoDB backups so `media` records (`publicId`, `secureUrl`, `altText`) remain synchronized with Cloudinary.

## Production Recommendation
- Use automated daily snapshots (e.g., MongoDB Atlas Continuous Backup) and test restores periodically in a staging database.
