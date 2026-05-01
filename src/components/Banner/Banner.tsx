import React from "react";
import { motion } from "framer-motion";
import some2 from "../../images/some2.png";
import { FaBookReader } from "react-icons/fa";
import { IoPersonAdd } from "react-icons/io5";
import { MdAccessTimeFilled } from "react-icons/md";
import type { Variants } from "framer-motion";

// 🔥 container animation (stagger)
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// 🔥 fade up animation
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut", // ✅ now allowed because Variants is typed
    },
  },
};

const Banner = () => {
  return (
    <section className="bg-gradient-to-b from-[#f9f9f9] to-white">
      <div className="container mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={some2}
            alt="Banner"
            className="w-full max-w-md md:max-w-lg rounded-xl"
          />
        </motion.div>

        {/* TEXT + STEPS */}
        <div className="flex flex-col justify-center text-center md:text-left space-y-10">

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold leading-snug"
          >
            The World's{" "}
            <span className="text-blue-500">Best</span> Leading Online Learning Platform
          </motion.h1>

          {/* STEP CARDS */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-end gap-6"
          >
            {/* CARD 1 */}
            <motion.div
              variants={itemVariants}
              className="w-full md:w-[80%] group flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <FaBookReader className="text-2xl text-blue-500 group-hover:text-yellow-500 transition" />
              <p className="text-lg font-medium text-gray-700">
                Over 10,000 Courses
              </p>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              variants={itemVariants}
              className="w-full md:w-[65%] group flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <IoPersonAdd className="text-2xl text-blue-500 group-hover:text-yellow-500 transition" />
              <p className="text-lg font-medium text-gray-700">
                Expert Instructors
              </p>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              variants={itemVariants}
              className="w-full md:w-[50%] group flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <MdAccessTimeFilled className="text-2xl text-blue-500 group-hover:text-yellow-500 transition" />
              <p className="text-lg font-medium text-gray-700">
                Lifetime Access
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Banner;