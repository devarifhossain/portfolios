export const menuData = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About Us",
    link: "/about",
  },
  {
    title: "Services",
    link: "/services",
    submenu: [
      { title: "Services", link: "/services" },
      { title: "Service Details", link: "/service-details" },
    ],
  },
  {
    title: "Pages",
    link: "#",
    submenu: [
      { title: "Faq's", link: "/faq" },
      { title: "Pricing", link: "/pricing" },
      { title: "Projects", link: "/projects" },
      { title: "Project Details", link: "/project-details" },
    ],
  },
  {
    title: "Blog",
    link: "#",
    submenu: [
      { title: "Blog", link: "/blog" },
      { title: "Blog Details", link: "/blog-details" },
    ],
  },
  {
    title: "Contact Us",
    link: "/contact",
  },
];
