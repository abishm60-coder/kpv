export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Kuthiraipanthivilai/@8.2169229,77.351416,74a,75y,284.74h,76.17t/data=!3m8!1e1!3m6!1sxOECs-uqwbxpirP2onD4bw!2e0!5s20250901T000000!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D13.829999999999998%26panoid%3DxOECs-uqwbxpirP2onD4bw%26yaw%3D284.74!7i16384!8i8192!4m7!3m6!1s0x3b04f9fcc1afe9d7:0x39da41232bb181fe!8m2!3d8.2172055!4d77.3513512!10e5!16s%2Fg%2F11ll8q0pxp?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Kudil Gallery' },
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Our Team' },
  { id: 'contact', label: 'Contact' },
];

export const SITE_CONTENT = {
  logo: {
    src: '/images/kpv-logo.webp',
    alt: 'KPV — பதுவை புனித அந்தோணியார் நற்பணிமன்றம் emblem',
  },
  hero: {
    title: 'Christmas Kudil',
    supportingLine: 'பதுவை புனித அந்தோணியார் நற்பணி மன்றம்',
    highlight: 'Eight years of memories · 2018–2025',
    upcoming: '2026 is loading…',
    primaryCta: 'Explore Kudil Memories',
    secondaryCta: 'Find Our Street',
  },
  gallery: {
    heading: 'Our Kudil Journey',
    supportingLine: 'Eight years of memories, one beautiful tradition.',
  },
  team: {
    eyebrow: 'KPV Volunteers',
    heading: 'Our Team',
    supportingLine: 'The volunteers and community members behind KPV Kudil.',
    photos: [
      {
        src: '/images/team/team-1.jpg',
        alt: 'KPV Kudil volunteer team gathering',
      },
      {
        src: '/images/team/team-2.jpg',
        alt: 'KPV Kudil volunteers at Kuthiraipanthivilai',
      },
      {
        src: '/images/team/team-3.jpg',
        alt: 'KPV Kudil team beside the Kudil',
      },
      {
        src: '/images/team/team-4.jpg',
        alt: 'KPV Kudil community and youth volunteers',
      },
      {
        src: '/images/team/team-5.jpg',
        alt: 'KPV Kudil team members on the street',
      },
      {
        src: '/images/team/team-6.jpg',
        alt: 'KPV Kudil youth team members together',
      },
    ],
  },
  about: {
    heading: 'About Our Kudil',
    intro:
      'This website records the annual Kudil tradition of Kuthiraipanthivilai and preserves the community’s shared memories from 2018 onward.',
    tamilStory: {
      heading: 'பதுவை புனித அந்தோணியார் நற்பணிமன்றம் (KPV)',
      paragraphs: [
        'எங்க மன்றத்தோட முக்கியமான சிறப்பு ஒவ்வொரு வருஷமும் நாங்க அமைக்கிற கிறிஸ்துமஸ் குடில்.',
        '2018-ஆம் வருஷம் சின்னதா ஆரம்பிச்ச இந்த முயற்சி, இன்னைக்கு வரைக்கும் தொடர்ந்து நடந்துட்டு இருக்கு. ஒவ்வொரு வருஷமும் எங்க தெருவுல இருக்கிற இளைஞர்களும், தன்னார்வலர்களும் சேர்ந்து புதுப்புது வடிவமைப்புல குடில் அமைச்சிட்டு வர்றோம்.',
        'இதுவரைக்கும் எட்டு குடில்கள் அமைச்சிருக்கோம். ஒவ்வொரு வருஷமும் முந்தின வருஷத்தை விட இன்னும் சிறப்பாகவும், அழகாகவும் குடில் அமைச்சிட்டு வர்றோம்.',
        'இப்போ 2026-ஆம் வருஷத்துக்கான குடில் வேலைகளும் நடந்துட்டு இருக்கு. வருஷா வருஷம் இன்னும் சிறப்பான குடில்களை உருவாக்கணும்ங்கிறதுதான் எங்களோட ஆசை.',
        '2018-ல் ஆரம்பிச்ச எங்க பயணம், இன்னைக்கு வரைக்கும் ஒற்றுமையோடும் ஆர்வத்தோடும் தொடர்ந்து வளர்ந்துட்டே இருக்கு.',
      ],
      stats: [
        { value: '8', label: 'Kudils Built' },
        { value: '2018', label: 'Founded' },
        { value: '100%', label: 'Volunteer' },
      ],
    },
    blocks: [
      {
        label: 'Shrine',
        lines: [
          "St. Antony's Shrine",
          'Kuthiraipanthivilai, Madathattuvilai, Villukuri',
        ],
      },
      {
        label: 'Kudil Season',
        lines: ['December every year', 'Open to all — free entry'],
      },
      {
        label: 'Organisation',
        lines: ['பதுவை புனித அந்தோணியார்', 'நற்பணிமன்றம் · KPV'],
        isTamil: true,
      },
    ],
  },
  location: {
    heading: 'Visit Kuthiraipanthivilai',
    addressLines: [
      'Kuthiraipanthivilai, Madathattuvilai',
      'Villukuri, Tamil Nadu, India',
    ],
    shrine: "St. Antony's Shrine",
    season: 'December every year · Open to all · Free entry',
    ctaLabel: 'Open in Google Maps',
    contactNote:
      'Official contact details for KPV will be added here once confirmed by the organising committee.',
  },
  footer: {
    title: 'KPV Kudil',
    organisation: 'பதுவை புனித அந்தோணியார் நற்பணிமன்றம் · KPV',
    location: 'Kuthiraipanthivilai, Villukuri, Tamil Nadu, India',
    copyright: '© 2026 KPV Kudil. All rights reserved.',
  },
};
