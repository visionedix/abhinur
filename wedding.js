/* Content taken from the Abhishek & Nupur invitation card. */
window.WEDDING = {
  bride: "Nupur",
  groom: "Abhishek",
  /* Shown in the order printed on the card. */
  names: ["Abhishek", "Nupur"],
  coupleName: "Abhishek & Nupur",
  tagline: "We eagerly await your presence",
  eyebrow: "Wedding invitation",
  city: "Vadodara",
  venueLine: "Vitthal Hall, Vadodara",

  ceremonyISO: "2027-01-29T08:00:00+05:30",
  dateDisplay: { day: "29th", month: "January 2027" },
  dateLine: "Friday, 29th January 2027",

  invite:
    "We cordially invite you and your family to bless the auspicious wedding ceremonies of Abhishek & Nupur.",

  story: [
    "With the blessings of our families, we invite you to the wedding ceremonies of Abhishek and Nupur.",
    "Please join us on Friday, 29th January 2027, as the day begins with Ganesh Sthapana and unfolds through the mandap muhurat, Grah Shanti, and a festive meal.",
    "Every ceremony will be held at Vitthal Hall, behind Saujanya Complex, opposite Mangala Traders, on Vadsar Kalali Main Road, Vadodara.",
  ],
  storyClose: "We eagerly await your presence.",

  questions: [
    {
      q: "Ganesh Sthapana · 8:00 AM",
      a: "The ceremonies open by invoking Lord Ganesha, asking for his blessing on the day.",
    },
    {
      q: "Mandap Muhurat · 8:45 AM",
      a: "The auspicious hour for the wedding rites under the mandap.",
    },
    {
      q: "Grah Shanti · 10:00 AM",
      a: "A prayer for peace, and for the blessings of the planets on the couple.",
    },
    {
      q: "Swaruchi Bhojan · 12:00 PM",
      a: "A festive meal shared with family and guests after the ceremonies.",
    },
  ],

  venue: {
    name: "Vitthal Hall",
    label: "Auspicious venue",
    address:
      "Behind Saujanya Complex, Opp. Mangala Traders, Vadsar Kalali Main Road, Vadodara.",
    map: "Vitthal Hall, Behind Saujanya Complex, Opp. Mangala Traders, Vadsar Kalali Main Road, Vadodara",
  },

  days: [
    {
      weekday: "Friday",
      title: "29 January",
      events: [
        {
          name: "Ganesh Sthapana",
          time: "8:00 AM",
          start: "20270129T080000",
          end: "20270129T084500",
          place: "Vitthal Hall, Vadodara",
          map: "Vitthal Hall, Vadsar Kalali Main Road, Vadodara",
        },
        {
          name: "Mandap Muhurat",
          time: "8:45 AM",
          start: "20270129T084500",
          end: "20270129T100000",
          place: "Vitthal Hall, Vadodara",
          map: "Vitthal Hall, Vadsar Kalali Main Road, Vadodara",
        },
        {
          name: "Grah Shanti",
          time: "10:00 AM",
          start: "20270129T100000",
          end: "20270129T120000",
          place: "Vitthal Hall, Vadodara",
          map: "Vitthal Hall, Vadsar Kalali Main Road, Vadodara",
        },
        {
          name: "Swaruchi Bhojan",
          time: "12:00 PM",
          start: "20270129T120000",
          end: "20270129T140000",
          place: "Vitthal Hall, Vadodara",
          map: "Vitthal Hall, Vadsar Kalali Main Road, Vadodara",
        },
      ],
    },
  ],

  cardImage: "assets/invitation.jpg",
  photosNote: "The invitation, just as it was printed.",
  closing: "We eagerly await your presence",
};
