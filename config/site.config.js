/**
 * Wedding Invitation Configuration
 * Rayan Ahmed Khan & Sana Fathima (Sample Template)
 *
 * ALL content, links, dates, theme presets, section toggles, and Supabase credentials live here.
 * Switch `theme.preset` between "ivorySage" and "pearlBlue" to change palettes & botanical motifs.
 * Set `isSample: false` and fill in your client's details before going live.
 */

const SITE_CONFIG = {
  isSample: true,

  meta: {
    title: "Rayan Weds Sana — The Nikah Invitation",
    description: "With the blessings of Allah, we cordially invite you to celebrate the Nikah ceremony of Rayan Ahmed Khan & Sana Fathima.",
    url: "",
    ogImage: "assets/images/share.jpg",
    favicon: "assets/images/favicon.svg",
    robots: "noindex, nofollow"
  },

  theme: {
    preset: "ivorySage", // "ivorySage" (default) | "pearlBlue"
    presets: {
      ivorySage: {
        bg: "#FBF9F4",
        bg2: "#F3EEE2",
        tint: "#C9D5C3",
        tintSoft: "#E6ECE2",
        ink: "#24402F",
        inkMuted: "#5F6F63",
        accent: "#B08D4A",
        line: "rgba(176,141,74,.35)",
        themeColor: "#FBF9F4",
        botanical: "olive"
      },
      pearlBlue: {
        bg: "#FCFBF8",
        bg2: "#F1F4F6",
        tint: "#DCE6EC",
        tintSoft: "#EAF0F4",
        ink: "#2C4257",
        inkMuted: "#647789",
        accent: "#BFA46F",
        line: "rgba(191,164,111,.4)",
        themeColor: "#FCFBF8",
        botanical: "wheat"
      }
    }
  },

  sections: {
    couple: true,
    ceremony: true,
    venue: true,
    countdown: true,
    wishes: true
  },

  event: {
    isoDateTime: "2027-02-10T11:00:00+05:30"
  },

  cover: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    tagline: "A CELEBRATION OF LOVE & FAITH",
    groomName: "Rayan",
    wedsText: "weds",
    brideName: "Sana",
    dateNumbers: "10 · 02 · 2027",
    dayName: "WEDNESDAY",
    sealMonogram: "R&S",
    buttonText: "OPEN INVITATION"
  },

  navigation: {
    monogram: "R&S",
    shareButtonText: "Share invitation",
    links: [
      { id: "intro", label: "Home" },
      { id: "couple", label: "Couple" },
      { id: "ceremony", label: "Ceremony" },
      { id: "venue", label: "Venue" },
      { id: "countdown", label: "Countdown" },
      { id: "wishes", label: "Wishes" }
    ]
  },

  intro: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    subKicker: "TOGETHER WITH OUR FAMILIES",
    kicker: "WE ARE GETTING MARRIED",
    month: "FEB",
    day: "10",
    weekday: "WEDNESDAY",
    year: "2027",
    lead: "With the blessings of Allah, we cordially invite you to the Nikah ceremony."
  },

  couple: {
    groom: {
      role: "THE GROOM",
      name: "Rayan Ahmed Khan",
      lineage: "S/o Ahmed Khan and Shabana Khan"
    },
    dividerText: "&",
    bride: {
      role: "THE BRIDE",
      name: "Sana Fathima",
      lineage: "D/o Abdul Latheef and Ruksana Latheef"
    }
  },

  ceremony: {
    heading: "The Nikah Ceremony",
    date: {
      label: "DATE",
      value: "10",
      subtext: "February 2027 · Wednesday"
    },
    time: {
      label: "TIME",
      value: "11:00 AM",
      subtext: "Indian Standard Time"
    }
  },

  venue: {
    name: "Al Noor Convention Center",
    area: "Sample Town",
    address: "Main Road, Sample Town, 000000",
    mapsButtonText: "Open location in Maps",
    mapsUrl: "https://maps.google.com/?q=sample",
    // Exact coordinates of the venue pin (from Google Maps URL @lat,lng or right-click). Leave empty ("") if unknown.
    lat: "",
    lng: "",
    // Optional: paste the src="..." URL from Google Maps > Share > Embed a map; it wins over everything else.
    mapEmbedSrc: "",
    calendarButtonText: "Add to Calendar",
    calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Nikah+Ceremony%3A+Rayan+Weds+Sana&dates=20270210T053000Z/20270210T063000Z&details=With+the+blessings+of+Allah%2C+we+cordially+invite+you+to+the+Nikah+ceremony+of+Rayan+Ahmed+Khan+and+Sana+Fathima.&location=Al+Noor+Convention+Center%2C+Sample+Town",
    copyButtonText: "Copy address",
    copiedToast: "Address copied"
  },

  countdown: {
    headingPrefix: "Counting down to ",
    headingAccent: "forever",
    subheading: "Until we begin our forever",
    completedText: "The blessed day is here!",
    isoDateTime: "2027-02-10T11:00:00+05:30"
  },

  wishes: {
    heading: "Leave Your Wishes",
    description: "Your prayers and wishes mean a lot to us.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      messageLabel: "Message",
      messagePlaceholder: "Write a warm dua or wish...",
      submitButtonText: "Send your wishes",
      submittingButtonText: "Sending...",
      successMessage: "Thank you for your warm wishes & prayers!",
      cooldownMessage: "Please wait before sending another wish.",
      errorMessage: "Could not send wish. Please try again."
    },
    ticker: {
      viewAllText: "View all wishes",
      emptyStateText: "Be the first to leave a wish.",
      pauseButtonAria: "Pause wish ticker",
      playButtonAria: "Resume wish ticker",
      prevButtonAria: "Previous wish",
      nextButtonAria: "Next wish"
    },
    modal: {
      title: "All Wishes & Prayers",
      closeAria: "Close all wishes",
      loadMoreText: "Load more"
    },
    limits: {
      nameMaxLength: 60,
      messageMaxLength: 300,
      cooldownSeconds: 60
    }
  },

  footer: {
    dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    gratitudeTitle: "With love & gratitude",
    gratitudeMessage: "Your presence will make our day complete.",
    wedsText: "weds",
    dateFormatted: "10 FEBRUARY 2027",
    copyright: "MADE WITH LOVE · 2027"
  },

  guestbook: {
    supabaseUrl: "YOUR_SUPABASE_URL",
    publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY",
    tableName: "wishes",
    isSample: true,
    sampleWishes: [
      {
        id: 1,
        name: "Faisal Rahman",
        message: "Mubarak Rayan & Sana! Barakallahu lakuma. Wishing you both a lifetime of joy.",
        created_at: "2026-11-20T10:00:00Z"
      },
      {
        id: 2,
        name: "Dr. Salim Kareem",
        message: "Congratulations to both families. May Allah bless this nikah with barakah.",
        created_at: "2026-11-20T11:30:00Z"
      },
      {
        id: 3,
        name: "Rashid Ali",
        message: "So happy for you both! Allahumma barik lakuma wa jama baynakuma fi khair.",
        created_at: "2026-11-20T14:15:00Z"
      },
      {
        id: 4,
        name: "Khadija & Tariq",
        message: "Wishing you a beautiful journey ahead filled with love, mercy, and peace.",
        created_at: "2026-11-21T09:45:00Z"
      },
      {
        id: 5,
        name: "Farhan Siddiqui",
        message: "Alhamdulillah! Heartfelt congratulations to you and your families.",
        created_at: "2026-11-21T16:20:00Z"
      },
      {
        id: 6,
        name: "Amina Yusuf",
        message: "May your home always be filled with warmth, laughter, and endless blessings.",
        created_at: "2026-11-22T08:10:00Z"
      },
      {
        id: 7,
        name: "Nadia & Bilal",
        message: "Sending our warmest duas for your Nikah. Can't wait to celebrate with you!",
        created_at: "2026-11-22T12:40:00Z"
      },
      {
        id: 8,
        name: "Sameer & Mariam",
        message: "May Allah unite your hearts in faith and grant you a blessed life together.",
        created_at: "2026-11-23T09:15:00Z"
      }
    ]
  }
};

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONFIG;
}
