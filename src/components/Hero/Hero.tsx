import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaPlay, FaCheckCircle, FaStar, FaUsers, FaAward } from "react-icons/fa";
import hero from "../../images/hero.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Variants } from "framer-motion";

export const FadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: {
    type: 'spring',
    stiffness: 100,
    duration: 0.5,
    delay,
  },
});

const Hero = () => {

  const floatAnimation = {
    initial: { opacity: 0, x: 100 },
    animate: {
      opacity: 1,
      x: 0,
      y: [0, -20, 0],
      transition: {
        duration: 0.6,
        delay: 0.4,
        ease: "easeInOut",
        y: {
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      },
    },
  };

  const shapeAnimation = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 0.1,
      transition: { duration: 1, delay: 0.2 },
    },
  };

  return (
    <section className="bg-linear-to-br from-[#e0e0e0] via-white to-[#f5f5f5] overflow-hidden relative">

      {/* Background Shapes */}
      <motion.div
        variants={shapeAnimation}
        initial="initial"
        animate="animate"
        className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl"
      />

      <motion.div
        variants={shapeAnimation}
        initial="initial"
        animate="animate"
        className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"
      />

      <div className="absolute inset-0 grid-bg opacity-50"></div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col justify-center relative z-20">


            <motion.div
              variants={FadeUp(0.2)}
              initial="initial"
              animate="animate"
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 w-fit mb-6 shadow-sm mx-auto md:mx-0"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full border-2 border-white"></div>
                ))}
              </div>

              <span className="text-sm font-semibold text-gray-700">
                <span className="text-yellow-500">★ 4.9</span> (500+ reviews)
              </span>
            </motion.div>

            <div className="text-center md:text-left space-y-6 lg:max-w-150">

              <motion.h1
                variants={FadeUp(0.4)}
                initial="initial"
                animate="animate"
                className="text-4xl lg:text-6xl font-bold leading-tight"
              >
                Welcome to IBTEx, Your{" "}
                <span className="bg-linear-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                  Trusted
                </span>{" "}
                IT Web Development Partner
              </motion.h1>

              <motion.p
                variants={FadeUp(0.6)}
                initial="initial"
                animate="animate"
                className="text-gray-600 text-lg leading-relaxed"
              >
                Transform your business with cutting-edge web solutions.
                We deliver innovative, scalable, and result-driven IT services
                that help you stay ahead in the digital world.
              </motion.p>

              {/* Features */}
              <motion.div
                variants={FadeUp(0.7)}
                initial="initial"
                animate="animate"
                className="flex flex-wrap gap-4 justify-center md:justify-start"
              >
                {["Expert Team", "24/7 Support", "Agile Process"].map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <FaCheckCircle className="text-green-500 text-sm" />
                    <span className="text-gray-700 text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </motion.div>

              {/* Buttons */}
              <motion.div
                variants={FadeUp(0.8)}
                initial="initial"
                animate="animate"
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                  Get Started
                  <IoIosArrowRoundForward className="text-2xl group-hover:translate-x-2 group-hover:-rotate-45 duration-300" />
                </button>

                <button className="bg-white text-gray-700 px-8 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200">
                  <FaPlay className="text-yellow-500 text-sm" />
                  Watch Demo
                </button>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={FadeUp(1.0)}
                initial="initial"
                animate="animate"
                className="pt-8 flex flex-wrap gap-8 justify-center md:justify-start border-t border-gray-200"
              >
                {[
                  { icon: <FaUsers className="text-yellow-500" />, value: "500+", label: "Happy Clients" },
                  { icon: <FaStar className="text-yellow-500" />, value: "98%", label: "Satisfaction" },
                  { icon: <FaAward className="text-yellow-500" />, value: "15+", label: "Awards Won" }
                ].map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="text-2xl">{stat.icon}</div>
                    <div>
                      <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center items-center relative">

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.05 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute w-96 h-96 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
            />

            <motion.img
                src={hero}
                alt="Hero"
                className="w-full max-w-md lg:max-w-lg relative z-10 drop-shadow-2xl"
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -20, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.4 },
                  x: { duration: 0.6, delay: 0.4 },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero;