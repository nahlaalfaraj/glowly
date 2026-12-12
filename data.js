/* GLOWLY prototype – sample data.
   All salons, people, prices, reviews and videos below are FICTIONAL sample data
   created for a university prototype. They do not describe real businesses. */
window.GLOWLY_DATA = {
  city: "Hail, Saudi Arabia",

  // Areas used for the location selector (approximate positions on a simple km grid).
  areas: [
    { id: "center", name: "Hail – City Center", x: 0, y: 0 },
    { id: "aziziyah", name: "Al Aziziyah", x: 2, y: 3 },
    { id: "naqrah", name: "Al Naqrah", x: -3, y: 1 },
    { id: "muntazah", name: "Al Muntazah", x: 4, y: -2 },
    { id: "khuzama", name: "Al Khuzama", x: -2, y: -4 },
    { id: "barzan", name: "Barzan", x: 0.5, y: -0.6 },
    { id: "samra", name: "Al Samra", x: 6, y: 4 },
    { id: "wasiti", name: "Al Wasiti", x: -5, y: -1 },
  ],

  categories: [
    { id: "hair-coloring", name: "Hair Coloring", group: "Hair", icon: "color" },
    { id: "haircut", name: "Haircut & Styling", group: "Hair", icon: "scissors" },
    { id: "keratin", name: "Keratin Treatment", group: "Hair", icon: "drop" },
    { id: "nail-art", name: "Nail Art", group: "Nails", icon: "nail" },
    { id: "mani-pedi", name: "Manicure & Pedicure", group: "Nails", icon: "hand" },
    { id: "bridal-makeup", name: "Bridal Makeup", group: "Makeup", icon: "crown" },
    { id: "party-makeup", name: "Party Makeup", group: "Makeup", icon: "lipstick" },
    { id: "cleansing-facial", name: "Deep Cleansing Facial", group: "Skincare", icon: "leaf" },
    { id: "soothing-facial", name: "Soothing Facial", group: "Skincare", icon: "leaf" },
    { id: "brightening-facial", name: "Brightening Facial", group: "Skincare", icon: "sun" },
    { id: "pore-facial", name: "Pore Cleansing Facial", group: "Skincare", icon: "leaf" },
    { id: "skin-consult", name: "Skin Consultation", group: "Skincare", icon: "chat" },
    { id: "brows-lashes", name: "Brows & Lashes", group: "Makeup", icon: "eye" },
  ],

  preferences: ["Organic products", "Private rooms", "Bridal packages", "Easy parking", "Open late"],

  salons: [
    {
      id: "lumiere", name: "Lumière Beauty Lounge", area: "aziziyah", x: 2.3, y: 2.6,
      rating: 4.8, reviewsCount: 214, palette: ["#F3A6C0", "#B79CE6"], icon: "lipstick",
      short: "Elegant lounge for hair styling, coloring and evening makeup.",
      about: "A calm, modern lounge known for soft balayage, glossy blow-outs and evening looks. Private rooms are available for brides and VIP sessions.",
      hours: "10:00 AM – 11:00 PM", phone: "+966 5X XXX 1101 (sample)",
      tags: ["Private rooms", "Open late", "Bridal packages"],
      services: [
        { id: "lum-1", cat: "hair-coloring", name: "Soft Balayage", price: 480, duration: 180 },
        { id: "lum-2", cat: "haircut", name: "Cut & Blow-out", price: 150, duration: 60 },
        { id: "lum-3", cat: "party-makeup", name: "Evening Glam Makeup", price: 350, duration: 75 },
        { id: "lum-4", cat: "bridal-makeup", name: "Bridal Makeup & Hair", price: 2200, duration: 240 },
        { id: "lum-5", cat: "brows-lashes", name: "Brow Shaping & Tint", price: 90, duration: 30 },
      ],
      offers: [{ id: "lum-o1", title: "15% off balayage this week", serviceId: "lum-1", discount: 15, ends: "30 Nov" }],
      packages: [{ name: "Glam Night Package", detail: "Blow-out + Evening makeup", price: 450 }],
      reviews: [
        { name: "Reem A.", rating: 5, text: "My balayage looks so natural. The stylist listened to exactly what I wanted.", date: "2 weeks ago" },
        { name: "Lama S.", rating: 5, text: "Beautiful place and very professional evening makeup.", date: "1 month ago" },
        { name: "Hessa M.", rating: 4, text: "Great result, but I waited 15 minutes past my time.", date: "1 month ago" },
      ],
    },
    {
      id: "rosepetal", name: "Rose Petal Salon", area: "naqrah", x: -2.7, y: 1.3,
      rating: 4.6, reviewsCount: 158, palette: ["#F7B3C2", "#E9799F"], icon: "color",
      short: "Hair color specialists – from subtle highlights to bold shades.",
      about: "Rose Petal focuses on hair coloring and color correction. Every color service starts with a short consultation and a strand test.",
      hours: "11:00 AM – 10:00 PM", phone: "+966 5X XXX 2202 (sample)",
      tags: ["Organic products", "Easy parking"],
      services: [
        { id: "ros-1", cat: "hair-coloring", name: "Full Hair Coloring", price: 380, duration: 150 },
        { id: "ros-2", cat: "hair-coloring", name: "Highlights", price: 420, duration: 160 },
        { id: "ros-3", cat: "haircut", name: "Trim & Styling", price: 110, duration: 45 },
        { id: "ros-4", cat: "keratin", name: "Keratin Smoothing", price: 650, duration: 180 },
      ],
      offers: [{ id: "ros-o1", title: "Free gloss treatment with any coloring", serviceId: "ros-1", discount: 0, ends: "15 Dec" }],
      packages: [{ name: "Color Refresh", detail: "Coloring + Trim", price: 460 }],
      reviews: [
        { name: "Nouf K.", rating: 5, text: "They fixed my old color and it looks amazing.", date: "3 weeks ago" },
        { name: "Sara F.", rating: 4, text: "Good prices and organic color options.", date: "2 months ago" },
      ],
    },
    {
      id: "velvet", name: "Velvet Nails Studio", area: "muntazah", x: 4.2, y: -1.6,
      rating: 4.7, reviewsCount: 189, palette: ["#C9B3F0", "#F3A6C0"], icon: "nail",
      short: "Creative nail art, gel extensions and relaxing pedicures.",
      about: "A cozy nail studio offering minimal and statement nail art, gel extensions and spa pedicures.",
      hours: "12:00 PM – 11:00 PM", phone: "+966 5X XXX 3303 (sample)",
      tags: ["Open late", "Easy parking"],
      services: [
        { id: "vel-1", cat: "nail-art", name: "Signature Nail Art", price: 180, duration: 75 },
        { id: "vel-2", cat: "nail-art", name: "Gel Extensions", price: 240, duration: 90 },
        { id: "vel-3", cat: "mani-pedi", name: "Spa Manicure & Pedicure", price: 160, duration: 90 },
      ],
      offers: [{ id: "vel-o1", title: "20% off spa mani-pedi on weekdays", serviceId: "vel-3", discount: 20, ends: "10 Dec" }],
      packages: [{ name: "Nail Day", detail: "Nail art + Spa pedicure", price: 300 }],
      reviews: [
        { name: "Ghada T.", rating: 5, text: "The nail art is so detailed and lasted three weeks.", date: "1 week ago" },
        { name: "Abeer N.", rating: 4, text: "Lovely designs, booking was easy.", date: "1 month ago" },
      ],
    },
    {
      id: "pureglow", name: "Pure Glow Skincare Studio", area: "khuzama", x: -2.2, y: -3.6,
      rating: 4.9, reviewsCount: 241, palette: ["#FFD8B8", "#F3A6C0"], icon: "leaf",
      short: "Gentle facials and skin consultations with specialists.",
      about: "Pure Glow offers cosmetic facials with gentle, organic products. Specialists start every new client with a short skin consultation.",
      hours: "10:00 AM – 9:00 PM", phone: "+966 5X XXX 4404 (sample)",
      tags: ["Organic products", "Private rooms"],
      services: [
        { id: "pur-1", cat: "cleansing-facial", name: "Deep Cleansing Facial", price: 280, duration: 60 },
        { id: "pur-2", cat: "soothing-facial", name: "Calm & Soothe Facial", price: 300, duration: 60 },
        { id: "pur-3", cat: "brightening-facial", name: "Radiance Brightening Facial", price: 340, duration: 70 },
        { id: "pur-4", cat: "pore-facial", name: "Pore Refining Facial", price: 310, duration: 60 },
        { id: "pur-5", cat: "skin-consult", name: "Skin Consultation", price: 120, duration: 30 },
      ],
      offers: [{ id: "pur-o1", title: "10% off your first facial", serviceId: "pur-1", discount: 10, ends: "31 Dec" }],
      packages: [{ name: "Glow Starter", detail: "Consultation + Cleansing facial", price: 360 }],
      reviews: [
        { name: "Maha R.", rating: 5, text: "Very calm place. The specialist explained everything before starting.", date: "5 days ago" },
        { name: "Dana H.", rating: 5, text: "My skin felt so fresh after the cleansing facial.", date: "3 weeks ago" },
      ],
    },
    {
      id: "amber", name: "Amber Bridal House", area: "barzan", x: 0.8, y: -0.9,
      rating: 4.7, reviewsCount: 97, palette: ["#F6C9A0", "#D98BC9"], icon: "crown",
      short: "Bridal and occasion makeup with full hair styling.",
      about: "Amber Bridal House prepares brides and their guests, with trial sessions and full bridal packages.",
      hours: "9:00 AM – 12:00 AM", phone: "+966 5X XXX 5505 (sample)",
      tags: ["Bridal packages", "Private rooms", "Open late"],
      services: [
        { id: "amb-1", cat: "bridal-makeup", name: "Full Bridal Package", price: 2500, duration: 300 },
        { id: "amb-2", cat: "party-makeup", name: "Guest Makeup", price: 300, duration: 60 },
        { id: "amb-3", cat: "haircut", name: "Updo Styling", price: 200, duration: 60 },
        { id: "amb-4", cat: "brows-lashes", name: "Lash Application", price: 120, duration: 30 },
      ],
      offers: [{ id: "amb-o1", title: "Free trial session with the bridal package", serviceId: "amb-1", discount: 0, ends: "31 Jan" }],
      packages: [{ name: "Bride & Mother", detail: "Bridal package + 1 guest makeup", price: 2700 }],
      reviews: [
        { name: "Asma J.", rating: 5, text: "I felt beautiful on my wedding day. Thank you!", date: "1 month ago" },
        { name: "Wejdan Q.", rating: 4, text: "Great makeup, the price is on the higher side.", date: "2 months ago" },
      ],
    },
    {
      id: "lavender", name: "Lavender Touch Salon", area: "samra", x: 5.6, y: 3.7,
      rating: 4.3, reviewsCount: 76, palette: ["#D9C8F5", "#9F86D9"], icon: "scissors",
      short: "Friendly neighborhood salon with fair prices.",
      about: "An all-round salon for everyday hair, nails and simple facials at budget-friendly prices.",
      hours: "10:00 AM – 10:00 PM", phone: "+966 5X XXX 6606 (sample)",
      tags: ["Easy parking"],
      services: [
        { id: "lav-1", cat: "haircut", name: "Haircut", price: 80, duration: 40 },
        { id: "lav-2", cat: "hair-coloring", name: "Root Touch-up Coloring", price: 250, duration: 90 },
        { id: "lav-3", cat: "mani-pedi", name: "Classic Mani-Pedi", price: 100, duration: 60 },
        { id: "lav-4", cat: "cleansing-facial", name: "Express Cleansing Facial", price: 200, duration: 45 },
      ],
      offers: [{ id: "lav-o1", title: "Haircut + mani-pedi for 160 SAR", serviceId: "lav-1", discount: 0, ends: "20 Dec" }],
      packages: [{ name: "Weekend Fresh", detail: "Haircut + Classic mani-pedi", price: 160 }],
      reviews: [
        { name: "Bashayer O.", rating: 4, text: "Good value and friendly staff.", date: "2 weeks ago" },
        { name: "Rahaf D.", rating: 4, text: "Nice haircut for a fair price.", date: "1 month ago" },
      ],
    },
    {
      id: "silkshine", name: "Silk & Shine Hair Studio", area: "wasiti", x: -4.7, y: -0.6,
      rating: 4.5, reviewsCount: 131, palette: ["#F3A6C0", "#C9B3F0"], icon: "drop",
      short: "Keratin, smoothing and color for healthy, shiny hair.",
      about: "Hair care specialists in smoothing treatments, glossing and dimensional color.",
      hours: "11:00 AM – 10:00 PM", phone: "+966 5X XXX 7707 (sample)",
      tags: ["Organic products"],
      services: [
        { id: "sil-1", cat: "keratin", name: "Keratin Treatment", price: 550, duration: 180 },
        { id: "sil-2", cat: "hair-coloring", name: "Dimensional Color", price: 520, duration: 170 },
        { id: "sil-3", cat: "haircut", name: "Cut & Treatment", price: 170, duration: 60 },
      ],
      offers: [{ id: "sil-o1", title: "10% off keratin + free trim", serviceId: "sil-1", discount: 10, ends: "5 Dec" }],
      packages: [{ name: "Silky Reset", detail: "Keratin + Cut", price: 680 }],
      reviews: [
        { name: "Joud L.", rating: 5, text: "My hair has never been this smooth.", date: "4 days ago" },
        { name: "Amal G.", rating: 4, text: "Nice results; the treatment took a long time.", date: "1 month ago" },
      ],
    },
    {
      id: "bloom", name: "Bloom Brows & Lashes", area: "naqrah", x: -3.4, y: 0.6,
      rating: 4.4, reviewsCount: 88, palette: ["#FFCFDA", "#D98BC9"], icon: "eye",
      short: "Brows, lashes and soft everyday makeup.",
      about: "A small studio for brow design, lash lifts and natural everyday makeup looks.",
      hours: "12:00 PM – 10:00 PM", phone: "+966 5X XXX 8808 (sample)",
      tags: ["Open late"],
      services: [
        { id: "blo-1", cat: "brows-lashes", name: "Lash Lift & Tint", price: 160, duration: 50 },
        { id: "blo-2", cat: "brows-lashes", name: "Brow Design", price: 70, duration: 30 },
        { id: "blo-3", cat: "party-makeup", name: "Soft Glam Makeup", price: 280, duration: 60 },
      ],
      offers: [{ id: "blo-o1", title: "Lash lift + brow design for 200 SAR", serviceId: "blo-1", discount: 0, ends: "18 Dec" }],
      packages: [{ name: "Fresh Face", detail: "Lash lift + Brow design", price: 200 }],
      reviews: [
        { name: "Ruba Y.", rating: 5, text: "Perfect brows, very natural.", date: "1 week ago" },
        { name: "Manar E.", rating: 4, text: "Lash lift lasted well.", date: "2 months ago" },
      ],
    },
  ],

  // Sample reels: each one belongs to a salon and features one of its services.
  reels: [
    { id: "r1", salonId: "lumiere", serviceId: "lum-1", scene: "hair", title: "Soft balayage transformation", desc: "From dark brown to soft honey balayage in one session.", likes: 1240 },
    { id: "r2", salonId: "velvet", serviceId: "vel-1", scene: "nails", title: "Pastel sparkle nail art", desc: "Our signature pastel set with tiny sparkle details.", likes: 980 },
    { id: "r3", salonId: "pureglow", serviceId: "pur-1", scene: "skin", title: "Deep cleansing facial session", desc: "A calm look at our 60-minute cleansing facial routine.", likes: 760 },
    { id: "r4", salonId: "amber", serviceId: "amb-1", scene: "makeup", title: "Bridal glam look", desc: "Soft bridal glam with long-lasting finish.", likes: 1510 },
    { id: "r5", salonId: "rosepetal", serviceId: "ros-2", scene: "hair", title: "Rose-gold highlights", desc: "Warm rose-gold highlights for a fresh new look.", likes: 870 },
    { id: "r6", salonId: "bloom", serviceId: "blo-1", scene: "lashes", title: "Lash lift before & after", desc: "Natural lift and tint – no extensions.", likes: 640 },
    { id: "r7", salonId: "silkshine", serviceId: "sil-1", scene: "hair", title: "Keratin smoothing results", desc: "Frizz-free, shiny hair after our keratin treatment.", likes: 720 },
    { id: "r8", salonId: "pureglow", serviceId: "pur-3", scene: "skin", title: "Brightening facial glow", desc: "Our radiance facial for a fresh, even look.", likes: 590 },
  ],

  // Specialist-reviewed suggestion rules (illustrative, as described in the report).
  skinRules: [
    { indicator: "blemishes", minLevel: 1, cat: "cleansing-facial", reason: "Some visible blemishes were observed. A cleansing facial is a common option to discuss with a specialist." },
    { indicator: "blemishes", minLevel: 3, cat: "skin-consult", reason: "Noticeable blemishes were observed. We suggest a consultation with a specialist (or a dermatologist if needed) before choosing a treatment." },
    { indicator: "redness", minLevel: 1, cat: "soothing-facial", reason: "Some redness was observed. A gentle, soothing facial may be suitable – please confirm with the specialist." },
    { indicator: "darkspots", minLevel: 1, cat: "brightening-facial", reason: "Some dark spots or uneven tone were observed. Brightening facials are commonly offered for this." },
    { indicator: "pores", minLevel: 2, cat: "pore-facial", reason: "Visible pores were observed. A pore cleansing facial may be relevant." },
  ],

  // Two illustrative demo scenarios for the simulated skin report.
  skinScenarios: [
    { id: "a", name: "Sample A – blemishes and pores",
      results: { blemishes: { level: 1, regions: "cheeks, chin" }, redness: { level: 0, regions: "–" }, darkspots: { level: 0, regions: "–" }, pores: { level: 2, regions: "nose, cheeks" } } },
    { id: "b", name: "Sample B – redness and dark spots",
      results: { blemishes: { level: 0, regions: "–" }, redness: { level: 1, regions: "cheeks" }, darkspots: { level: 1, regions: "forehead" }, pores: { level: 1, regions: "nose" } } },
  ],

  // Demo customer account (fictional contact details; no real data).
  demoUser: {
    name: "Nahlah Alfaraj", accountType: "Customer", membership: "Glow Member",
    email: "demo.customer@glowly.app", phone: "", area: "center", photo: "",
    prefs: { categories: ["hair-coloring", "cleansing-facial"], budgetMin: 300, budgetMax: 500, minRating: 4, tags: ["Organic products"], maxDistance: 10 },
    settings: { notifications: true, saveSkinResults: true, personalized: true },
  },
  demoOwnerSalonId: "lumiere",
};
