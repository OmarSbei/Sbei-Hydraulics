# S&S Hydraulics — Hydraulic Solutions & Engineering Web Application

Bilingual corporate web application for **S&S Hydraulics**, built to showcase hydraulic systems engineering, testing center capabilities, component catalogs, and engineering team contacts across English (`LTR`) and Arabic (`RTL`) experiences[cite: 7, 8].

## Key Features
- **Bilingual Support (`LTR` & `RTL`)**: Dedicated English (`index.html`) and Arabic (`arabic.html`) pages with `Cairo` and `Inter` typography and `dir="rtl"` layout support[cite: 7, 8].
- **Dark & Light Theme Switcher**: Persistent theme toggle (`data-theme` stored in `localStorage`) with dark mode by default[cite: 7, 8, 9].
- **Hydraulic Services & Process Showcase**: Overview of testing, custom system design, training, repair/maintenance, test bench manufacturing, and component supply aligned with ISO 4413, ISO 1219, and ISO 4406[cite: 7, 8].
- **Engineering Team Section**: Responsive team profiles (`880x1184` portrait framing) with direct contact and WhatsApp links[cite: 7, 8, 10].
- **Interactive UI & WhatsApp Consultation Form**: Mobile drawer navigation, FAQ accordion, datasheet table search, and `#quoteForm` validation that formats inquiries into a pre-filled WhatsApp message[cite: 9].

## Tech Stack
- **Markup**: Semantic HTML5 with `LocalBusiness` JSON-LD structured data[cite: 7, 8]
- **Styling**: Custom CSS (`styles.css`) with CSS custom properties, dark/light themes, and responsive breakpoints[cite: 10]
- **Scripting**: Vanilla JavaScript (`script.js`) handling theme state, mobile navigation, scroll reveals, FAQ accordions, live table filtering, and WhatsApp lead generation[cite: 9]

## Project Structure
- `index.html` — English landing page[cite: 7]
- `arabic.html` — Arabic (`RTL`) landing page[cite: 8]
- `styles.css` — Shared stylesheet for layout, themes, components, and responsive rules[cite: 10]
- `script.js` — Shared client-side behavior and WhatsApp form handler[cite: 9]
- `assets/` — Brand assets, engineering imagery, and team portraits[cite: 7, 8]
