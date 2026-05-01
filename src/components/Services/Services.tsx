import React from "react";
import { TbWorldWww } from "react-icons/tb";
import { FaMobileScreen } from "react-icons/fa6";
import { HiComputerDesktop } from "react-icons/hi2";
import { DiDatabase } from "react-icons/di";
import { FcDataProtection } from "react-icons/fc";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";


const ServiceData = [
  { id: 1, title: "Web Development", icon: <TbWorldWww /> },
  { id: 2, title: "UI/UX Design", icon: <HiComputerDesktop /> },
  { id: 3, title: "Mobile Apps", icon: <FaMobileScreen /> },
  { id: 4, title: "Backend Systems", icon: <DiDatabase /> },
  { id: 5, title: "Cyber Security", icon: <FcDataProtection /> },
  { id: 6, title: "Cloud Solutions", icon: <TbWorldWww /> },
];

//  Container animation (stagger effect)
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
//  Card animation
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const Services = () => {
  return (
    <section id="services" className="bg-linear-to-b from-white to-[#f9f9f9]">
      <div className="container mx-auto px-4 py-16">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Services We Provide
          </h1>
          <p className="text-gray-600 mt-4">
            We deliver high-quality solutions tailored to your business needs.
          </p>
        </div>

        {/* GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {ServiceData.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="group bg-white border border-gray-100 rounded-2xl shadow-sm flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* ICON */}
              <div className="text-4xl text-blue-500 mb-4 transition-all duration-300 group-hover:text-yellow-500 group-hover:scale-110">
                {service.icon}
              </div>

              {/* TITLE */}
              <h1 className="text-lg font-semibold text-gray-800">
                {service.title}
              </h1>

              {/* UNDERLINE ANIMATION */}
              <div className="w-0 h-[2px] bg-yellow-500 mt-3 transition-all duration-300 group-hover:w-10"></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;