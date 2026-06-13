# Bilder austauschen

Lege eigene Fotos hier ab und passe die `src`-Attribute in `index.html` an:

| Datei | Verwendung |
|-------|-----------|
| `hero.jpg` | Hero-Hintergrund — CSS-Variable `--hero-image` in `css/style.css` |
| `about.jpg` | Über-uns-Bereich (ca. 900×1125) |

**Hero** — in `css/style.css`:
```css
--hero-image: url('images/hero.jpg');
```

**Über uns** — `<img>` in `.about-image`:
```html
src="images/about.jpg"
```

Aktuelle Platzhalter: Unsplash (Hazmat / Einsatzfahrzeug).
