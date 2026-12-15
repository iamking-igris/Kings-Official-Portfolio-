export const site = {
  name: "Michael Anyanwu",
  title: "Michael Anyanwu • Software developer in Lagos",
  description:
    "Most people call me King. Explore my work on Fanecto, Richmirabel and Dameen, play with my experiments, or drop me a note.",
  url: "https://michaelanyanwu.name.ng",
  location: "Lagos, Nigeria",
  email: "michaelkm555@gmail.com",
  keywords: [
    "Michael Anyanwu",
    "King",
    "Lagos",
    "software developer",
    "full stack",
    "Fanecto",
    "Richmirabel",
  ],
};
export const navItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Playground", href: "/playground" },
  { label: "My room", href: "/room" },
  { label: "Guestbook", href: "/guestbook" },
  { label: "Contact", href: "/contact" },
];
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "King",
  jobTitle: "Software developer",
  url: site.url,
  image: site.url + "/michael.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [
    "https://github.com/iamking-igris",
    "https://www.linkedin.com/in/michaelanyanwu.dev",
    "https://www.instagram.com/michaelanyanwu.dev",
    "https://x.com/michaelanyanwu_",
  ],
};
