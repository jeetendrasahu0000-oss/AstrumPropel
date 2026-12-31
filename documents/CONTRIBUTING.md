# Contributing — AstrumPropel

1. Create a feature branch from `main` using clear names (e.g., `feat/blog-tags`, `fix/seo-canonical`).
2. Keep frontend and backend changes modular and strictly typed (no `any` unless unavoidable).
3. Never commit `.env` files, API keys, passwords, or real customer data.
4. Run verification before opening a pull request:
   ```bash
   npm run build:shared
   npm run build:backend
   npm run build:frontend
   ```
5. Update the corresponding files in `documents/` (especially `API_DOCUMENTATION.md`, `DATABASE_DESIGN.md`, and `CHANGELOG.md`).
