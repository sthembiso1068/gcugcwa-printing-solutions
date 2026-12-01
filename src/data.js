export const PHONE_DISPLAY = "068 088 7358";
export const PHONE_TEL = "+27680887358";
export const WHATSAPP = "https://wa.me/27680887358";
export const EMAIL = "gcugcwaprintingsolutions@gmail.com";
export const ADDRESS = "Nsimbini, Mdanyana Road, Ntabankulu Area, KwaZulu-Natal";
export const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Gcugcwa+printing+solutions+Mdanyana+Road+Nsimbini";
export const TIKTOK = "https://www.tiktok.com/@gcugcwa_printing13";

export function whatsappLink(text) {
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Prices" },
  { to: "/work", label: "Our Work" },
  { to: "/resellers", label: "Resellers" },
  { to: "/academy", label: "Skills Academy" },
  { to: "/contact", label: "Contact" },
];

export const services = [
  {
    code: "01",
    title: "Printing Services",
    summary:
      "Black and colour copies, school projects, scanning, laminating, CV typing, picture enlargement, and free customer Wi-Fi.",
    points: [
      "Photocopy",
      "Colour copy",
      "CV printing",
      "New format documents",
      "Laminating",
      "Picture enlargement",
      "Free Wi-Fi",
    ],
    price: "R2 – R10 / page",
    note: "CV typing + print R30 – R50 · Laminating R15 – R30",
  },
  {
    code: "02",
    title: "Digital Services",
    summary:
      "We sit with you and finish the forms that used to mean a taxi ride into town.",
    points: [
      "PSIRA renewal",
      "Bookings",
      "Tax number",
      "ID booking",
      "Online application",
    ],
    price: "R30 – R120",
    note: "Online applications R30 – R80 · PSIRA, tax, and ID R50 – R120",
  },
  {
    code: "03",
    title: "Business Printing",
    summary:
      "Short-run waterproof labels for motor oil, brake fluid, antifreeze, honey, cosmetics, detergents, and bottled water. Plus cards, flyers, and invoice books.",
    points: [
      "Business cards",
      "Pamphlets",
      "Colour labels",
      "Sticker labels",
      "Business plans",
    ],
    price: "R1.50 – R4.50 / label",
    note: "Business cards (100) R150 – R250 · Flyers (100 A5) R250 – R350",
  },
  {
    code: "04",
    title: "Sublimation Printing",
    summary:
      "Custom T-shirts, mugs, caps, phone covers, keyholders, and fridge magnets. Pressed in-house on Mdanyana Road.",
    points: [
      "Plastic mugs",
      "T-shirt printing",
      "Phone case printing",
      "Personalised key holder",
      "Personalised mug",
      "Personalised cap",
    ],
    price: "From R35",
    note: "Keyholders R35 – R50 · Mugs & caps R85 – R120 · T-shirts R140 – R220",
  },
  {
    code: "05",
    title: "Canvas Frames",
    flyer: "/flyers/canvas.jpg",
    summary:
      "Premium quality canvas frames and portrait PVC boards. Treasure your memories every day. Stretched on a strong wooden frame and ready to hang.",
    points: [
      "Canvas standard",
      "Canvas A3, A2, A1 and A0",
      "Portrait PVC A3, A2 and A1",
      "Vibrant full colour print",
      "Ready to hang",
    ],
    price: "From R225",
    note: "A3 R500 · A2 R700 · A1 R900 · A0 R1,100",
  },
  {
    code: "06",
    title: "Water Bottle Orders",
    flyer: "/flyers/water.jpg",
    summary:
      "500ml bottles with a full-colour waterproof wrap. The price includes the bottle and the print. Funerals, weddings, churches, and meetings.",
    points: ["50 bottles", "100 bottles", "200 bottles", "Your logo or photo on the wrap"],
    price: "50 for R600",
    note: "100 for R1,000 · 200 for R1,800",
  },
  {
    code: "07",
    title: "Graduation Packages",
    flyer: "/flyers/graduation.jpg",
    summary:
      "Class of 2026 packs for crèches and primary schools. Photo, certificate, calendar, and gifts, priced per learner.",
    points: [
      "A4 graduation photo",
      "Personalised certificate",
      "Custom A3 calendar",
      "Mug, bottle, keyholder, or magnet depending on the pack",
    ],
    price: "R90 – R400+",
    note: "Bronze R90 · Silver R150 · Gold R200 · Platinum R300 · Diamond R400+",
  },
  {
    code: "08",
    title: "Banners",
    flyer: "/flyers/banners.jpg",
    summary:
      "Pull-up banners and X-banners for businesses, schools, churches, and campaigns. Large format printing, ready to stand.",
    points: ["Pull-up banner", "X-banner", "Outdoor event banners", "Promotional posters"],
    price: "X-banner from R650",
    note: "Pull-up banners R950 – R1,350",
  },
];

export const priceGroups = [
  {
    id: "cafe",
    kicker: "Walk-in counter",
    title: "Printing Services",
    rows: [
      ["Black & colour copies / prints", "R2 – R10 / page"],
      ["CV typing and print", "R30 – R50"],
      ["Laminating, A4 or A3", "R15 – R30"],
      ["Customer Wi-Fi", "Free"],
    ],
  },
  {
    id: "digital",
    kicker: "Sit-down help",
    title: "Digital Services",
    rows: [
      ["Online applications", "R30 – R80"],
      ["PSIRA, SARS tax number, Smart ID booking", "R50 – R120"],
    ],
  },
  {
    id: "labels",
    kicker: "For makers & shops",
    title: "Business Printing",
    rows: [
      ["Container labels (volume dependent)", "R1.50 – R4.50 each"],
      ["Business cards, 100", "R150 – R250"],
      ["Flyers, 100 × A5", "R250 – R350"],
    ],
  },
  {
    id: "water",
    kicker: "Events",
    title: "Water Bottle Orders",
    note: "Price includes the bottle and the waterproof label.",
    rows: [
      ["50 bottles", "R600 · R12 each"],
      ["100 bottles", "R1,000 · R10 each"],
      ["200 bottles", "R1,800 · R9 each"],
    ],
  },
  {
    id: "gifts",
    kicker: "Heat press",
    title: "Sublimation Printing",
    rows: [
      ["Keyholders and fridge magnets", "R35 – R50"],
      ["Mugs and caps", "R85 – R120"],
      ["Printed T-shirts", "R140 – R220"],
    ],
  },
  {
    id: "canvas",
    kicker: "Walls & stages",
    title: "Canvas Frames",
    rows: [
      ["Canvas, standard", "R225"],
      ["Canvas A3", "R500"],
      ["Canvas A2", "R700"],
      ["Canvas A1", "R900"],
      ["Canvas A0", "R1,100"],
      ["Portrait PVC A3 / A2 / A1", "R250 / R350 / R500"],
    ],
  },
  {
    id: "banners",
    kicker: "Large format",
    title: "Banners",
    rows: [
      ["X-banner", "R650 – R850"],
      ["Pull-up banner", "R950 – R1,350"],
    ],
  },
  {
    id: "grad",
    kicker: "Crèches & primary schools",
    title: "2026 Graduation Packages",
    note: "Per learner. Contents change with the package: photo, certificate, A3 calendar, mug, bottle, keyholder, magnet.",
    rows: [
      ["Bronze", "R90"],
      ["Silver", "R150"],
      ["Gold", "R200"],
      ["Platinum", "R300"],
      ["Diamond", "R400+"],
    ],
  },
];

export const steps = [
  {
    n: "01",
    title: "Send the brief",
    text: "WhatsApp the photo, logo, bottle size, or wording to 068 088 7358.",
  },
  {
    n: "02",
    title: "Approve the proof",
    text: "You get a digital mock-up, usually within 24 hours. We print after you say yes.",
  },
  {
    n: "03",
    title: "We press it",
    text: "Counter work is done through the day. Labels, shirts, and mugs are batched in the evening and on weekends.",
  },
  {
    n: "04",
    title: "Collect or we deliver",
    text: "Pick up on Mdanyana Road, or we deliver across Ntabankulu and the KZN / Eastern Cape corridor.",
  },
];

export const courses = [
  {
    title: "Computer & digital skills",
    items: [
      "Basic computer use",
      "Microsoft Word, Excel, and PowerPoint",
      "Internet, email, and typing",
    ],
  },
  {
    title: "Printing & design",
    items: [
      "How a print job moves from file to finish",
      "Flyers, posters, and business cards",
      "T-shirt and sublimation printing",
      "Heat press, pricing, and customer care",
    ],
  },
  {
    title: "Creative design",
    items: [
      "Canva and logo basics",
      "Posters, invitations, and photo layouts",
      "Photography basics",
    ],
  },
  {
    title: "Cashier & retail",
    items: [
      "Till and POS operation",
      "Customer service and stock",
      "Handling money and sales",
    ],
  },
  {
    title: "Office administration",
    items: [
      "Reception and telephone manner",
      "Filing and simple bookkeeping",
      "CV writing and job applications",
    ],
  },
  {
    title: "Security awareness",
    items: [
      "Access control, guarding, and patrol basics",
      "Event and control-room awareness",
      "First aid awareness and PSIRA guidance",
    ],
  },
  {
    title: "Entrepreneurship",
    items: [
      "Starting a small business",
      "Marketing on a phone",
      "Money, pricing, and customer records",
    ],
  },
];

export const workTabs = [
  "All",
  "Printing Services",
  "Business Printing",
  "Sublimation Printing",
  "Canvas Frames",
  "Graduation Packages",
];

export const gallery = [
  {
    src: "/work/labels-sheet.jpg",
    title: "Pinegel Detergent",
    cat: "Business Printing",
    caption: "Colour labels and sticker labels: Pinegel Detergent, made with love.",
  },
  {
    src: "/work/detergent-bottles.jpg",
    title: "Pinegel, Dishwasher and Air Freshener",
    cat: "Business Printing",
    caption: "The same Okuhle labels on the bucket, dishwasher bottle, and air-freshener sprays.",
  },
  {
    src: "/work/business-cards.jpg",
    title: "Miss N Simelane",
    cat: "Business Printing",
    caption: "Business cards for Miss N Simelane, founder, Masonte Detergent.",
  },
  {
    src: "/work/lobola-invite.jpg",
    title: "Philile & Musa",
    cat: "Business Printing",
    caption: "Lobola celebration invite for Philile and Musa.",
  },
  {
    src: "/work/tribute-frame.jpg",
    title: "A Life Intertwined With God's Love",
    cat: "Printing Services",
    caption: "A framed photo tribute, printed and ready to give.",
  },
  {
    src: "/work/photo-prints.jpg",
    title: "Photo Prints",
    cat: "Printing Services",
    caption: "Picture enlargement and gloss photo prints.",
  },
  {
    src: "/work/immunization-card.jpg",
    title: "Baby Health Immunization Card",
    cat: "Printing Services",
    caption: "Road to Health card. Normal design R60. With the baby's picture R80.",
  },
  {
    src: "/work/photo-mugs.jpg",
    title: "Personalised Mug",
    cat: "Sublimation Printing",
    caption: "Photo mugs with matching personalised key holders.",
  },
  {
    src: "/work/more-mugs.jpg",
    title: "Personalised Mugs",
    cat: "Sublimation Printing",
    caption: "Four ceramic photo mugs from one family order.",
  },
  {
    src: "/work/couple-mug.jpg",
    title: "Personalised Mug",
    cat: "Sublimation Printing",
    caption: "A couple photo mug with a heart.",
  },
  {
    src: "/work/keyholders.jpg",
    title: "Personalised Key Holder",
    cat: "Sublimation Printing",
    caption: "Round and square photo key holders.",
  },
  {
    src: "/work/gift-tray.jpg",
    title: "Dikela",
    cat: "Sublimation Printing",
    caption: "Myeni wam. A Dikela tray and matching mug.",
  },
  {
    src: "/work/photo-clock.jpg",
    title: "I'm Her King",
    cat: "Sublimation Printing",
    caption: "I'm her King and I'm his Queen, on a frame and a photo clock.",
  },
  {
    src: "/work/party-cups.jpg",
    title: "Malusi & Noompilo",
    cat: "Sublimation Printing",
    caption: "Mr & Mrs H cups for Malusi and Noompilo.",
  },
  {
    src: "/work/phone-cases.jpg",
    title: "Phone Case Printing",
    cat: "Sublimation Printing",
    caption: "Custom phone covers, pressed and packed.",
  },
  {
    src: "/work/event-shirts.jpg",
    title: "Isibani Samaciko",
    cat: "Sublimation Printing",
    caption: "T-shirt printing for Isibani Samaciko.",
  },
  {
    src: "/work/team-polos.jpg",
    title: "Ingwane Phaqa",
    cat: "Sublimation Printing",
    caption: "Named polos for Ingwane Phaqa.",
  },
  {
    src: "/work/yellow-polos.jpg",
    title: "Zulu",
    cat: "Sublimation Printing",
    caption: "Named yellow polos with the Zulu mark.",
  },
  {
    src: "/work/pink-polos.jpg",
    title: "Mkhize",
    cat: "Sublimation Printing",
    caption: "Named pink polos with the Mkhize mark.",
  },
  {
    src: "/work/christmas-shirts.jpg",
    title: "Family Name Shirts",
    cat: "Sublimation Printing",
    caption: "A letter and a name on every shirt: Amanda, Thabiso, Monwa, and the family.",
  },
  {
    src: "/work/family-shirts.jpg",
    title: "Family Name Shirts",
    cat: "Sublimation Printing",
    caption: "The same family shirts, worn on the day.",
  },
  {
    src: "/work/branded-polos.jpg",
    title: "Menziwa",
    cat: "Sublimation Printing",
    caption: "Menziwa polos, chest print and full back print.",
  },
  {
    src: "/work/hoodie-print.jpg",
    title: "T-Shirt Printing",
    cat: "Sublimation Printing",
    caption: "A full-colour graphic on a hoodie.",
  },
  {
    src: "/work/canvas-couple.jpg",
    title: "Canvas Frames",
    cat: "Canvas Frames",
    caption: "Premium quality canvas, stretched and ready to hang.",
  },
  {
    src: "/work/canvas-grad.jpg",
    title: "Canvas Frames",
    cat: "Canvas Frames",
    caption: "A graduation canvas, collected on the day.",
  },
  {
    src: "/work/graduation-sale.jpg",
    title: "Graduation Sale",
    cat: "Graduation Packages",
    caption: "I just graduated. Photo calendars for the Class of 2026.",
  },
];

export const flyers = [
  {
    src: "/flyers/services.jpg",
    title: "Services",
    caption: "Printing Services, Digital Services, Business Printing, Sublimation Printing, Banners, and Free Wi-Fi.",
  },
  {
    src: "/flyers/canvas.jpg",
    title: "Canvas Frames",
    caption: "Canvas from R225 to A0 at R1,100. Portrait PVC from R250.",
  },
  {
    src: "/flyers/water.jpg",
    title: "Water Bottle Orders",
    caption: "50 for R600, 100 for R1,000, 200 for R1,800. Price includes bottle and printing.",
  },
  {
    src: "/flyers/graduation.jpg",
    title: "2026 Graduation Packages",
    caption: "Bronze R90, Silver R150, Gold R200, Platinum R300, Diamond R400+ per learner.",
  },
  {
    src: "/flyers/resellers.jpg",
    title: "Gcugcwa Resellers Platform",
    caption: "We don't just print. We create opportunities.",
  },
  {
    src: "/flyers/banners.jpg",
    title: "Pull-Up Banners",
    caption: "Gcugcwa Printing Solutions and Isinamuva Skills Academy.",
  },
];
