export const siteConfig = {
  name: "Apex Driving School",
  tagline: "Driving lessons in Canberra (Manual and Auto)",
  phone: {
    display: "0417 143 433",
    tel: "0417143433",
  },
  email: "office@apexdrivingschool.com.au",
  bookingUrl: "https://bookitlive.net/book/apex_canberra",
  serviceArea: "Northside Canberra",
  suburbs: ["Belconnen", "Gungahlin", "City (Civic)", "Dickson", "Braddon", "Turner"],
  hours: {
    weekdays: "Mon–Fri 7:00am–8:30pm",
    saturday: "Sat 7:00am–7:00pm",
    sunday: "Sun by appointment",
  },
  vehicles: {
    manual: "Subaru WRX",
    automatic: "Toyota Corolla (or equivalent)",
  },
  pricing: {
    from: "$100/hour AUD",
    note: "Confirm current pricing when booking",
  },
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
}

export type SiteConfig = typeof siteConfig
