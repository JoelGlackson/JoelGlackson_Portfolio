# Assets Guide

Replace placeholders without changing any component code:

1. **Profile photo**: Put your photo at `public/profile.jpg` and set `profileImageUrl: '/profile.jpg'` in `src/data/portfolio.ts`.
2. **Project screenshots**:
   - `public/projects/nexus.png` -> set `previewImageUrl: '/projects/nexus.png'` on the NEXUS project in `src/data/portfolio.ts`
   - `public/projects/family-tree.png` -> set `previewImageUrl: '/projects/family-tree.png'` on the Family Tree project
   - `public/projects/videography.png` -> set `previewImageUrl: '/projects/videography.png'` on the Videography project
3. **Certificates**:
   - `public/certificates/masters-in-python.jpg`
   - `public/certificates/python-surana.jpg`
   - `public/certificates/linux-surana.jpg`
   -> set `imageUrl` on each certificate entry in `src/data/portfolio.ts`.
