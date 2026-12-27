/* ------------------------------------------------------------------
   EDIT THIS FILE to change anything written on the invitation.
   Photographs: replace the files in /images (keep the same file names),
   or point the paths below at your own files.
   ------------------------------------------------------------------ */
const WEDDING = {
  groom: 'Bala',
  bride: 'Ragavi',
  tamil: 'திருமண அழைப்பிதழ்',            // "Wedding invitation"
  message: 'Under a sky of a thousand lamps, we begin.',
  enter: 'Enter invitation',

  start: '2027-02-11T07:30:00+05:30',     // the muhurtham; drives the countdown
  end: '2027-02-11T09:00:00+05:30',
  dateLong: 'Thursday, 11 February 2027',
  city: 'Karur',
  invite: 'invite you to celebrate their wedding',
  threshold: 'Through these doors, two families become one.',

  families: {
    title: 'Two families',
    intro: 'With the blessings of our elders, we would love you to meet the two people at the heart of it all.',
    people: [
      { name: 'Vikram', role: 'The groom', photo: 'images/groom.webp', focus: '62% 30%',
        parents: 'Son of Mr. Sivakumar and Mrs. Valarmathi',
        about: 'An architect who sketches temple towers on the back of every receipt, and never says no to a second filter coffee.' },
      { name: 'Ragavi', role: 'The bride', photo: 'images/bride.webp', focus: '50% 40%',
        parents: 'Daughter of Mr. Anbalagan and Mrs. Gowri',
        about: 'A Bharatanatyam dancer and teacher, named after the moon, who can find a rhythm in rain on a tin roof.' }
    ]
  },

  story: {
    title: 'Our story',
    photo: 'images/couple.webp',
    moments: [
      { when: 'August 2023', title: 'The day we met', text: 'A cousin’s wedding, a missing garland, and two strangers sent to find another one before the music stopped.' },
      { when: 'December 2024', title: 'The long walks', text: 'Margazhi mornings, kolams drying on wet doorsteps, and conversations that always outlasted the road.' },
      { when: 'June 2026', title: 'The question', text: 'He asked beside the temple tank at dusk. She said yes before he had finished the sentence.' }
    ]
  },

  venue: {
    title: 'Where we marry',
    name: 'Sri Meenakshi Kalyana Mandapam',
    address: 'West Chithirai Street, Madurai, Tamil Nadu 625001',
    mapsQuery: 'Meenakshi Amman Temple, West Chithirai Street, Madurai',  // what Google Maps searches for
    rows: [
      ['Muhurtham', '7:30 to 9:00 in the morning'],
      ['Wedding breakfast', 'From 9:15, on banana leaves'],
      ['Getting there', 'About 12 km from Madurai Airport and 1.5 km from Madurai Junction']
    ]
  },

  events: {
    title: 'The celebrations',
    intro: 'Three days, five ceremonies. Turn a card for the place and what to wear.',
    list: [
      { name: 'Nichayathartham', photo: 'images/event-engagement.webp', focus: '60% 60%', day: 'Tuesday, 9 February', time: '6:30 PM',
        text: 'The formal engagement, when both families exchange plates of blessings.', place: 'Kalyana Mandapam, main hall', wear: 'Ivory, blush and gold', swatches: ['#efe3cf', '#c98f86', '#d9a94e'] },
      { name: 'Nalangu', photo: 'images/event-nalangu.webp', focus: '60% 60%', day: 'Wednesday, 10 February', time: '10:00 AM',
        text: 'Turmeric, songs and games that turn two families into one noisy household.', place: 'Mandapam garden', wear: 'Turmeric yellow and leaf green', swatches: ['#e3a81c', '#4d6b2c', '#f3e6c0'] },
      { name: 'Mappillai Azhaippu', photo: 'images/event-procession.webp', focus: '60% 50%', day: 'Wednesday, 10 February', time: '6:00 PM',
        text: 'The groom arrives in procession with nadaswaram, lamps and dancing.', place: 'East tower street to the Mandapam', wear: 'Bright silks and jasmine', swatches: ['#c8501f', '#8c1f2b', '#f2ead8'] },
      { name: 'Muhurtham', photo: 'images/event-muhurtham.webp', focus: '45% 50%', day: 'Thursday, 11 February', time: '7:30 AM',
        text: 'The sacred knot is tied before the fire, at the auspicious hour.', place: 'Kalyana Mandapam, main hall', wear: 'Kanchipuram silk and veshti', swatches: ['#7a1a24', '#d9a94e', '#f6eedd'] },
      { name: 'Reception', photo: 'images/event-reception.webp', focus: '50% 60%', day: 'Thursday, 11 February', time: '7:00 PM',
        text: 'An evening of music, dinner and more photographs than anyone needs.', place: 'Kalyana Mandapam, grand hall', wear: 'Evening festive', swatches: ['#1d1512', '#b98a3c', '#3b2a4a'] }
    ]
  },

  gallery: {
    title: 'Moments in gold',
    intro: 'Tap a photograph to open it.',
    photos: [
      { src: 'images/gallery-1.webp', alt: 'A couple in red walking to a palace gate hung with flowers', caption: 'Walking in together' },
      { src: 'images/gallery-2.webp', alt: 'Two pairs of hands holding rice over a brass plate', caption: 'Rice for abundance' },
      { src: 'images/gallery-3.webp', alt: 'A hennaed hand in gold bangles resting on embroidered silk', caption: 'Henna and gold' },
      { src: 'images/gallery-8.webp', alt: 'A bride and groom exchanging garlands under falling petals', caption: 'Petals and garlands' },
      { src: 'images/gallery-4.webp', alt: 'Rice falling from joined hands during a ceremony', caption: 'Showered with grace' },
      { src: 'images/gallery-5.webp', alt: 'Candles and marigolds floating in a brass bowl', caption: 'Marigolds by lamplight' },
      { src: 'images/gallery-6.webp', alt: 'Sandal paste being placed on a bride’s hand', caption: 'Sandal and turmeric' },
      { src: 'images/gallery-7.webp', alt: 'A bride in purple silk adjusting her bangles', caption: 'Before the music starts' }
    ]
  },

  wishes: {
    title: 'Light the lamp',
    intro: 'Touch each wick to light it. Five flames, five blessings for the couple.',
    blessings: ['Love', 'Laughter', 'Health', 'Patience', 'Plenty'],
    done: 'All five are lit. Now send up a wish.',
    placeholder: 'May your days be bright',
    button: 'Release your lantern',
    note: 'Wishes drift away with the lantern. They are not saved or sent.'
  },

  finale: {
    lead: 'With full hearts, we wait for you',
    text: 'Your presence is the only gift we need. Come early, stay late, and let us share one more cup of coffee before you go.',
    sign: 'With love, the families of Bala and Ragavi',
    replay: 'Return to the beginning'
  }
};
