import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers, 
  FaLightbulb, 
  FaHeart, 
  FaRocket, 
  FaHandshake,
  FaLaptopCode,
  FaChartLine
} from "react-icons/fa";

// Animations
const FadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeInOut" },
});

const StaggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const StaggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

// Floating animation
const FloatAnimation = {
  initial: { y: 0 },
  animate: { 
    y: [0, -10, 0],
    transition: { 
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  }
};

const About = () => {

  const teamMembers = [
    { name: "John Smith", role: "CEO & Founder", image: "👨‍💼", delay: 0.2 },
    { name: "Sarah Johnson", role: "Lead Developer", image: "👩‍💻", delay: 0.3 },
    { name: "Mike Chen", role: "Creative Director", image: "🎨", delay: 0.4 },
    { name: "Emily Brown", role: "Project Manager", image: "📊", delay: 0.5 },
  ];

  const values = [
    { icon: <FaLightbulb />, title: "Innovation" },
    { icon: <FaHeart />, title: "Excellence" },
    { icon: <FaHeart />, title: "Integrity" },
    { icon: <FaHandshake />, title: "Collaboration" },
  ];

  const stats = [
    { number: "8+", label: "Years Experience", icon: <FaRocket /> },
    { number: "500+", label: "Projects", icon: <FaLaptopCode /> },
    { number: "100+", label: "Clients", icon: <FaUsers /> },
    { number: "15+", label: "Team", icon: <FaChartLine /> },
  ];

  return (
    <section id="about" className="bg-gradient-to-br from-white via-gray-50 to-blue-50 py-20">

      <div className="container mx-auto px-4">

        {/* Hero */}
        <div className="text-center mb-20">
          <motion.h1
            {...FadeUp(0.3)}
            initial="initial"
            whileInView="animate"
            className="text-4xl md:text-6xl font-bold text-gray-800"
          >
            About IBTEx
          </motion.h1>
        </div>

        {/* Stats */}
        <motion.div
          variants={StaggerContainer}
          initial="initial"
          whileInView="animate"
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={StaggerItem} className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-3xl text-blue-500 mb-2">{stat.icon}</div>
              <h3 className="text-xl font-bold">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {values.map((v, i) => (
            <motion.div key={i} {...FadeUp(0.2 + i * 0.1)} className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-3xl text-blue-500 mb-3">{v.icon}</div>
              <h3 className="font-bold">{v.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* ✅ NEW TEAM HEADER */}
        <motion.div
          {...FadeUp(0.2)}
           id="team" className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Meet Our <span className="text-blue-500">Team</span>
          </h2>
          <p className="text-gray-600 mt-2">
            The minds behind the magic 🚀
          </p>
        </motion.div>

        {/* Team */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {teamMembers.map((m, i) => (
            <motion.div 
              key={i} 
              {...FadeUp(0.2 + m.delay)} 
              whileHover={{ y: -10 }}
              className="bg-white p-6 rounded-xl shadow text-center transition-all"
            >
              <div className="text-5xl mb-3">{m.image}</div>
              <h3 className="font-bold text-lg">{m.name}</h3>
              <p className="text-sm text-blue-500">{m.role}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;