export const siteConfig = {
  name: "Vishnu Multi Speciality Hospital",
  shortName: "Vishnu Hospital",
  tagline: "Compassionate care. Clinical excellence.",
  description:
    "A trusted multi-speciality hospital offering round-the-clock emergency services, advanced diagnostics, and specialist consultations under one roof.",
  logo: "/images/logo.jpeg",
  logoAlt: "Vishnu Multi Speciality Hospital logo",

  contact: {
    phone: "+918742243122",
    emergency: "+918742243122",
    email: "info@vishnuhospital.com",
    address: {
      line1: "Shop No 10-2-107, Sri Lakshmi Nilayam,",
      line2: "Mammilagudam, Near Karnataka Bank, Station Road, Khammam-507001, Telangana",
    },
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.0!2d80.6480!3d16.5062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzIyLjMiTiA4MMKwMzgnNTIuOCJF!5e0!3m2!1sen!2sin!4v1700000000000",
    mapLink: "https://maps.google.com/?q=Vishnu+Multi+Speciality+Hospital",
  },

  hours: {
    opd: "Mon – Sat: 8:00 AM – 8:00 PM",
    emergency: "24 Hours / 7 Days",
    pharmacy: "24 Hours",
    lab: "6:00 AM – 9:00 PM",
  },

  social: {
    facebook: "https://facebook.com/vishnuhospital",
    instagram: "https://instagram.com/vishnuhospital",
    youtube: "https://youtube.com/@vishnuhospital",
    whatsapp: "https://wa.me/08869255777",
  },

  images: {
    hero: "/images/doctors/doctor1.png"  ,
    about: "/images/hospitalinside.jpg",
    facility: "/images/doctors/doctor-1.jpg",
    lab: "/images/doctors/doctor-1.jpg",
    team: "/images/doctors/doctor-1.jpg",
    placeholder: "/images/placeholder.svg",
  },
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Departments", path: "/departments" },
  { label: "Doctors", path: "/doctors" },
  { label: "Appointments", path: "/appointments" },
  { label: "Contact", path: "/contact" },
];

export const stats = [
  { value: "25+", label: "Years of Service" },
  { value: "40+", label: "Specialist Doctors" },
  { value: "15", label: "Departments" },
  { value: "50K+", label: "Patients Treated" },
];
