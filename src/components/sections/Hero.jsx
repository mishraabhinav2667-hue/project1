import { ArrowRight, PhoneCall, Play, Award, Building2 } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    title: "Completed Projects",
  },
  {
    number: "15+",
    title: "Years Experience",
  },
  {
    number: "120+",
    title: "Expert Engineers",
  },
  {
    number: "100%",
    title: "Client Satisfaction",
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] text-white">

      {/* Background Image */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80')",
        }}
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/75" />

      {/* Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-green-500/20 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-500/20 blur-[140px]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <motion.span
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-5 py-2 text-sm font-medium text-green-400 backdrop-blur-md"
          >
            <Award size={16} />

            Trusted Construction Company Since 2009
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .3 }}
            className="mt-8 text-5xl font-extrabold leading-tight lg:text-7xl"
          >
            Building

            <span className="block text-green-500">
              Dream Homes
            </span>

            With Quality

            <span className="block text-yellow-400">
              & Excellence
            </span>

          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .5 }}
            className="mt-8 max-w-2xl text-lg leading-9 text-gray-300"
          >
            At BuildPro, we believe every structure tells a story.
            From luxury homes and commercial complexes to modern
            renovations and architectural masterpieces, our team
            delivers innovative construction solutions with unmatched
            craftsmanship. Every brick we lay reflects our commitment
            to quality, safety, durability, and customer satisfaction.
            With more than 15 years of industry experience, we transform
            your vision into timeless spaces built to inspire generations.
          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .7 }}
            className="mt-10 flex flex-wrap gap-5"
          >

            <NavLink
              to="/contact"
              className="group flex items-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold transition hover:bg-green-700"
            >
              Get Free Quote

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </NavLink>

            <NavLink
              to="/services"
              className="flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-md transition hover:bg-white hover:text-black"
            >
              <PhoneCall size={18} />

              Contact Us
            </NavLink>

            <button className="flex items-center gap-3 rounded-xl border border-yellow-500 px-8 py-4 font-semibold text-yellow-400 transition hover:bg-yellow-500 hover:text-black">
              <Play size={18} />

              Watch Company Profile
            </button>

          </motion.div>

          {/* STATS */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .9 }}
            className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4"
          >

            {stats.map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition hover:-translate-y-2 hover:border-green-500"
              >

                <h2 className="text-3xl font-bold text-green-400">
                  {item.number}
                </h2>

                <p className="mt-2 text-gray-300">
                  {item.title}
                </p>

              </div>

            ))}

          </motion.div>

        </motion.div>

        {/* RIGHT STARTS HERE */}
                <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          {/* Main Image */}

          <motion.img
            initial={{ scale: 0.9 }}
            animate={{
              scale: 1,
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
            alt="Construction"
            className="w-full rounded-3xl border border-white/10 shadow-2xl"
          />

          {/* Rating Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
            }}
            transition={{
              delay: 0.6,
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute -left-6 top-10 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl shadow-xl"
          >
            <h3 className="text-3xl font-bold text-yellow-400">
              ⭐ 4.9/5
            </h3>

            <p className="mt-2 text-sm text-gray-200">
              Rated Excellent by
            </p>

            <p className="font-semibold">
              1,000+ Happy Clients
            </p>
          </motion.div>

          {/* Experience Card */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{
              opacity: 1,
              y: [0, 10, 0],
            }}
            transition={{
              delay: 0.8,
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute -right-6 bottom-10 rounded-2xl border border-green-500/30 bg-green-600/20 p-6 backdrop-blur-xl shadow-xl"
          >
            <Building2
              size={42}
              className="mb-4 text-green-400"
            />

            <h3 className="text-4xl font-bold">
              15+
            </h3>

            <p className="mt-2 text-gray-200">
              Years of Construction Excellence
            </p>
          </motion.div>

          {/* Floating Badge */}

          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute left-1/2 top-1/2 rounded-full border border-yellow-500/40 bg-yellow-500/20 px-6 py-3 backdrop-blur-xl"
          >
            <span className="font-semibold text-yellow-300">
              ISO Certified Company
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex flex-col items-center">

          <span className="mb-3 text-sm tracking-widest text-gray-300 uppercase">
            Scroll Down
          </span>

          <div className="flex h-14 w-8 justify-center rounded-full border-2 border-white">

            <motion.div
              animate={{
                y: [0, 18, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="mt-2 h-3 w-3 rounded-full bg-green-500"
            />

          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Hero;