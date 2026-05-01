import React from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaEnvelope, FaPaperPlane } from "react-icons/fa";

const Subscribe = () => {
  // Animation variants
  const SlideUp = (delay: number) => {
    return {
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay: delay, ease: "easeInOut" },
    };
  };

  const PulseAnimation = {
    initial: { scale: 1 },
    animate: { 
      scale: [1, 1.05, 1],
      transition: { 
        duration: 2, 
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };

  const BellRing = {
    initial: { rotate: 0 },
    animate: { 
      rotate: [0, 15, -15, 10, -10, 0],
      transition: { 
        duration: 1.5, 
        delay: 1,
        repeat: Infinity,
        repeatDelay: 3
      }
    }
  };

  return (
    <section id='contact' className='bg-linear-to-r from-blue-50 to-indigo-50'>
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header Section */}
          <div className="text-center mb-10">
            <motion.div 
              variants={BellRing}
              initial="initial"
              animate="animate"
              className="inline-flex items-center justify-center mb-6"
            >
              <div className="bg-blue-500 rounded-full p-4 shadow-lg">
                <FaBell className="text-white text-3xl" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Stay Updated with{' '}
              <span className="text-blue-500">Latest News</span>
            </h2>
            
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Subscribe to our newsletter and never miss out on new courses, 
              educational resources, and exclusive offers!
            </p>
          </div>

          {/* Subscribe Form */}
          <motion.div 
            variants={SlideUp(0.4)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors duration-300 text-gray-700"
                />
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-linear-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300"
              >
                <span>Subscribe Now</span>
                <FaPaperPlane className="text-white" />
              </motion.button>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t-2 border-gray-100">
              {[
                { text: "Weekly updates", color: "text-blue-500" },
                { text: "Exclusive content", color: "text-indigo-500" },
                { text: "Free resources", color: "text-purple-500" }
              ].map((benefit, index) => (
                <motion.div 
                  key={index}
                  variants={PulseAnimation}
                  initial="initial"
                  animate="animate"
                  className="flex items-center justify-center gap-2"
                >
                  <div className={`w-2 h-2 ${benefit.color} bg-current rounded-full`}></div>
                  <span className="text-gray-600 text-sm">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Trust Badge */}
            <motion.p 
              variants={SlideUp(0.6)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
              className="text-center text-gray-500 text-sm mt-6"
            >
              🔒 No spam, unsubscribe anytime. We respect your privacy.
            </motion.p>
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            variants={SlideUp(0.6)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {[
              { number: "10K+", label: "Active Students", color: "from-blue-500 to-blue-600" },
              { number: "500+", label: "Video Tutorials", color: "from-indigo-500 to-indigo-600" },
              { number: "50+", label: "Expert Teachers", color: "from-purple-500 to-purple-600" },
              { number: "24/7", label: "Support Available", color: "from-pink-500 to-pink-600" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`bg-linear-to-r ${stat.color} rounded-xl p-4 text-center text-white shadow-lg`}
              >
                <h3 className="text-2xl font-bold">{stat.number}</h3>
                <p className="text-sm opacity-90">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Subscribe;