/* ==========================================================================
   TinkRex 8051 — site content
   --------------------------------------------------------------------------
   This is the only file you need for day-to-day updates.

   ADD A NEWSLETTER   -> copy one block inside SITE_CONTENT.newsletters
   ADD AN ACHIEVEMENT -> copy one block inside SITE_CONTENT.achievements
   CHANGE A LINK      -> edit SITE_CONTENT.links or SITE_CONTENT.socials
   CHANGE THE TEXT    -> edit the strings under hero / purpose / goal
   ========================================================================== */

window.SITE_CONTENT = {
  hero: {
    kicker: 'Foster Senior High School’s TinkRex',
    title: 'FIRST® Robotics Team',
    accent: '8051',
    blurb: 'We are a student-run FIRST® Robotics Competition team in Tukwila, Washington. Every day after school we design, machine, wire and program robots, then take them to competition.',
    primaryCta: { label: 'Read our newsletters', href: '#newsletters' },
    secondaryCta: { label: 'Support the team', href: '#support' }
  },

  stats: [
    { value: '2026', label: 'PNW District Championship qualifiers' },
    { value: 'FRC', label: 'FIRST® Robotics Competition' },
    { value: 'Tukwila, WA', label: 'Foster Senior High School' },
    { value: 'Open to all', label: 'Every student is welcome' }
  ],

  purpose: [
    'Every day after school, our team of students gathers and pursues something that interests them. Electrical work, programming, or creating Instagram posts: it all brings us together. The club gives us a space to learn engineering skills that match our interests, like programming, operating a CNC machine, 3D printing, and more, by building robots.',
    'We get to showcase our work at FRC (FIRST® Robotics Competition) events. At competitions we meet new people with shared interests and get more comfortable socializing and working with people we have just met.',
    'Our community is inclusive to anyone and everyone. Nobody is left out of pursuing their interests.'
  ],

  goal: 'Our goal is to build, refine and master our skills, and have fun while doing it. Once competition season rolls around, the team aims for #1 in the FIRST® Robotics Competition.',

  achievements: [
    {
      year: '2026',
      title: 'Reached the PNW District Championship',
      detail: 'After a full district season, TinkRex finally made it to the PNW District Championship in 2026.'
    }
  ],

  newsletters: [
    { date: '04/29/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/1ACqhl3VcLVaQfjX_8K9IKnwXO_tjKZZS/edit' },
    { date: '04/13/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/1qqUYlIMwmL0mAkqvfGx77aIrnplSVFkbVtgTLrJp9-w/edit?tab=t.0' },
    { date: '3-4/??/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/1nw_AFxIpCRMbafqTX3A-yld2PKg_NkyS/edit?usp=sharing&ouid=108783972939852923384&rtpof=true&sd=true' },
    { date: '03/15/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/15GKhhHfWL0Wol9W3WQ2Rqk6QYckDKmtB/edit' },
    { date: '03/11/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/1QtT0CRgURn2dOX05P1ZJA9UGD8stL7HJ/edit?usp=sharing&ouid=108783972939852923384&rtpof=true&sd=true' }
  ],

  links: {
    donate: 'https://secure.givelively.org/donate/washington-first-robotics/tink-rex',
    donateLabel: 'Donate to TinkRex',
    email: 'tinkrex8051@gmail.com'
  },

  socials: [
    { name: 'Instagram', handle: '@tinkrex', url: 'https://www.instagram.com/tinkrex/', icon: 'instagram' },
    { name: 'TikTok', handle: '@tinkrex8051', url: 'https://www.tiktok.com/@tinkrex8051', icon: 'tiktok' },
    { name: 'The Blue Alliance', handle: 'Team 8051', url: 'https://www.thebluealliance.com/team/8051', icon: 'trophy' },
    { name: 'Email', handle: 'tinkrex8051@gmail.com', url: 'mailto:tinkrex8051@gmail.com', icon: 'mail' }
  ]
};
