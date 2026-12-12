# GLOWLY – Interactive Web Prototype

*Your Beauty, Your Way.*

GLOWLY is an interactive prototype of a beauty discovery platform. It was built for a
University of Hail Software Engineering seminar project (College of Computer Science and Engineering).

> **Prototype notice:** all salons, prices, reviews, people and videos are **fictional sample data**.
> Bookings and sharing are demos only. Nothing is sent to real salons, and no real AI model is included.

## How to run it

There is no build step and nothing to install.

**Live demo:** https://nahlaalfaraj.github.io/glowly/

Or run it locally:

1. Download this repository (Code → Download ZIP) and unzip it.
2. Open `index.html` in Chrome, Edge, Safari or Firefox (double-click it).

If you prefer a local web server (optional):

```bash
cd glowly
python3 -m http.server 8080
# then open http://localhost:8080
```

To see the mobile layout on a computer, open your browser's developer tools and turn on device mode, or make the window narrow.

## Demo accounts

- **Customer (default):** Nahlah Alfaraj · Glow Member · Hail, Saudi Arabia. The contact details are fictional.
- **Salon Owner:** owner of *Lumière Beauty Lounge* (sample salon).

To switch between them, use the pill in the top bar, or the button at the bottom of the Profile screen.

## Features

| Feature | Status |
|---|---|
| Home: greeting, location, search, featured and nearby salons, popular services, offers, trending reels | Working |
| Explore: search, filters (service, location, price, rating), sorting, service comparison table | Working |
| Salon profile: info, contact, services and prices, portfolio, reels, reviews, offers and packages | Working |
| Reels: vertical full-screen feed, autoplay, tap to pause, double-tap to like, like, save, share, mute, salon and service links, booking | Working. Sample salons use animated placeholder clips that are labelled as samples. Videos uploaded by the owner are real video files. |
| Smart Beauty Finder: filters and a weighted ranking with an explanation for each result | Working. Rule-based matching, not machine learning. |
| AI Skin Analysis: consent, photo upload and preview, analysis steps, report, suggestions, salons | Simulated. The photo is **not** analyzed. The report uses labelled sample values. |
| Consultation report: form, live preview, save, copy text, share with a salon, specialist comments | Working. Print / Save PDF appears when the app is opened directly in a browser. |
| Customer profile: edit details and photo, Beauty Preferences used by the Finder, favorites, saved services, liked and saved reels, bookings (cancel), reports, privacy settings | Working |
| Salon Owner dashboard: edit info, logo, cover and portfolio images; add, edit and remove services and prices; manage offers and packages; upload or choose reels linked to services; accept or decline bookings; reply to reports; preview the salon as a customer | Working |
| Persistence | `localStorage` keeps data and edits after a refresh. Uploaded videos are kept in IndexedDB on this device. Use **Profile → Settings → Reset all demo data** to start again. |
| Not implemented | Real login, payments, a backend or database, real notifications, and a real AI skin model |

## Project structure

```
glowly/
├── index.html              # app shell
├── glowly-logo.png         # GLOWLY logo
├── styles.css              # brand styles (pink–purple identity), responsive layout
├── data.js                 # ALL sample data (salons, services, offers, reels, rules, demo accounts)
├── art.js                  # icons + generated artwork (salon covers, sample reel animations)
├── store.js                # single shared state + localStorage / IndexedDB persistence
├── ui.js                   # shared components: cards, sheets, booking, service details, toasts
├── views-customer.js       # Home, Explore & compare, Salon profile
├── views-reels.js          # Reels feed
├── views-ai.js             # AI Beauty hub, Smart Beauty Finder, Skin Analysis demo, Consultation Report
├── views-profile.js        # Customer profile
├── views-owner.js          # Salon Owner dashboard
└── app.js                  # routing (#home, #explore, #reels, #ai-beauty, #profile…) and events
```

It is built with plain HTML, CSS and JavaScript, with no framework and no dependencies. Fonts come from Google Fonts when you are online.

## Smart Beauty Finder logic

1. **Filter:** keep a salon only if it offers the selected service, its price (after any offer) is inside the budget, it is within the maximum distance, and its rating meets the minimum.
2. **Rank:** score = 30% price fit + 25% distance + 25% rating + 10% preferences + 10% offer.
3. **Explain:** each result lists the criteria it meets. When nothing matches, the closest options are shown with the reasons they don't match.

## Privacy

Photos in the skin demo are read locally in the browser. They are never uploaded, never saved, and can be deleted at any time. The skin feature is **preliminary cosmetic guidance, not a medical diagnosis.**
