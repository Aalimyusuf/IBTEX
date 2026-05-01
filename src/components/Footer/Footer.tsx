import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
  FaHeart
} from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import { IoIosArrowRoundForward } from "react-icons/io";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Services", link: "/services" },
    { name: "Courses", link: "/courses" },
    { name: "Contact", link: "/contact" },
  ];

  const services = [
    { name: "Web Development", link: "/services/web-development" },
    { name: "Mobile Development", link: "/services/mobile-development" },
    { name: "UI/UX Design", link: "/services/ui-ux-design" },
    { name: "Digital Marketing", link: "/services/digital-marketing" },
    { name: "IT Consulting", link: "/services/it-consulting" },
  ];

  const resources = [
    { name: "Blog", link: "/blog" },
    { name: "Tutorials", link: "/tutorials" },
    { name: "FAQs", link: "/faqs" },
    { name: "Support", link: "/support" },
    { name: "Privacy Policy", link: "/privacy" },
  ];

  const socialIcons = [
    { icon: <FaFacebookF />, link: "https://facebook.com", color: "hover:bg-blue-600" },
    { icon: <FaTwitter />, link: "https://twitter.com", color: "hover:bg-sky-500" },
    { icon: <FaInstagram />, link: "https://instagram.com", color: "hover:bg-pink-600" },
    { icon: <FaLinkedinIn />, link: "https://linkedin.com", color: "hover:bg-blue-700" },
    { icon: <FaGithub />, link: "https://github.com", color: "hover:bg-gray-800" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: "easeInOut" }
  });

  const staggerContainer = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <footer className="relative bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-400 rounded-full blur-3xl"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full blur-3xl"
        />
      </div>

      {/* Simplified Grid Background */}
      <div className="absolute inset-0 opacity-5"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand */}
          <motion.div 
            variants={fadeUp(0.1)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-linear-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <TbWorldWww className="text-white text-2xl" />
              </div>
              <h2 className="text-2xl font-bold bg-linear-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                IBTEx
              </h2>
            </div>

            <p className="text-gray-300 mb-6">
              Empowering businesses with innovative IT solutions and cutting-edge web development.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <FaMapMarkerAlt className="text-yellow-500" />
                123 Digital Avenue
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <FaPhone className="text-yellow-500" />
                +234 (802) 633-4703
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <FaEnvelope className="text-yellow-500" />
                info@ibtex.com
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp(0.2)} initial="initial" whileInView="animate">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <motion.li key={link.name} whileHover={{ x: 5 }}>
                  <a href={link.link} className="group flex items-center gap-2 text-sm text-gray-300 hover:text-yellow-500">
                    <IoIosArrowRoundForward className="opacity-0 group-hover:opacity-100 text-yellow-500" />
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp(0.3)} initial="initial" whileInView="animate">
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <motion.li key={service.name} whileHover={{ x: 5 }}>
                  <a href={service.link} className="text-sm text-gray-300 hover:text-yellow-500">
                    {service.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={fadeUp(0.4)} initial="initial" whileInView="animate">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <motion.li key={resource.name} whileHover={{ x: 5 }}>
                  <a href={resource.link} className="text-sm text-gray-300 hover:text-yellow-500">
                    {resource.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div variants={staggerContainer} initial="initial" whileInView="animate" className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            {/* Socials */}
            <div className="flex gap-3">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 text-gray-300 hover:text-white ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-400 text-center">
              © {currentYear} IBTEx. All rights reserved. Made by IBTEx Team.
            </p>

            {/* Scroll Up */}
            <button
              type="button"
              onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-500 hover:bg-orange-500"
            >
              <FaArrowUp />
            </button>

          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;