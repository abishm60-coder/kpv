# KPV Kudil — Kuthiraipanthivilai

A React community website documenting the annual Kudil tradition of **Kuthiraipanthivilai**, organised by **பதுவை புனித அந்தோணியார் நற்பணிமன்றம் · KPV**, preserving memories from **2018 to 2025** with **2026** featured as coming soon.

## Getting Started

### Prerequisites
- Node.js (v18 or newer)
- npm

### Installation & Local Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Adding the Official Logo & Kudil Photographs

1. **Official KPV Logo**  
   Save the official emblem as:
   ```text
   public/images/kpv-logo.webp
   ```
   The site automatically displays this logo in the navbar, hero, about section, and footer using `object-fit: contain`.

2. **Year-by-Year Kudil Photographs (2018–2025)**  
   Place photographs for each completed year inside its corresponding folder:
   ```text
   public/images/kudil/2018/
   public/images/kudil/2019/
   public/images/kudil/2020/
   public/images/kudil/2021/
   public/images/kudil/2022/
   public/images/kudil/2023/
   public/images/kudil/2024/
   public/images/kudil/2025/
   ```
   Then register each photo in [`src/data/kudilYears.js`](src/data/kudilYears.js) inside that year's `images` array:
   ```js
   {
     src: '/images/kudil/2024/kudil-1.jpg',
     alt: 'KPV Kudil 2024 at Kuthiraipanthivilai',
     caption: 'December 2024'
   }
   ```
   Years with images will display their cover photo and open an accessible lightbox viewer when clicked. Years without images yet display a clean archive placeholder.

## Project Structure

```text
src/
  components/
    AboutSection.jsx
    Footer.jsx
    Hero.jsx
    KpvLogo.jsx
    KudilGallery.jsx
    KudilYearCard.jsx
    LocationSection.jsx
    Navbar.jsx
  data/
    kudilYears.js
    siteContent.js
  styles/
    components.css
    global.css
  App.jsx
  main.jsx
public/
  images/
    kudil/
      2018/ ... 2025/
```
