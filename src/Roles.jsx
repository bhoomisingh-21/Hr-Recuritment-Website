import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { roles } from "./roleList";
import { scrollToSection } from "./scrollToSection";

export default function Roles() {
  const still = useReducedMotion();
  return (
    <section id="roles" className="bg-black text-white pt-12 pb-20 md:pt-20 md:pb-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title mb-8 md:mb-12">Roles we offer</h2>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {roles.map((role, i) => (
            <motion.li
              key={role.name}
              initial={still ? false : { rotate: (i % 2 ? 1 : -1) * 5, y: 70, opacity: 0 }}
              whileInView={{ rotate: 0, y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: "spring", stiffness: 120, damping: 17, delay: (i % 4) * 0.06 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden"
            >
              <img
                src={role.image}
                alt=""
                loading="lazy"
                width="800"
                height="1000"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              <h3
                className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6 text-[1.05rem] sm:text-2xl font-bold leading-[1.12] tracking-[-0.02em]"
                style={{ color: role.ink }}
              >
                {role.name}
              </h3>
            </motion.li>
          ))}
          <li className="aspect-[4/5]">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/20 p-3.5 sm:p-6 transition-colors hover:border-green-500"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="self-end w-8 h-8 sm:w-12 sm:h-12 text-green-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
              <span className="text-[1.05rem] sm:text-2xl font-bold leading-[1.12] tracking-[-0.02em]">
                Hiring for another role? Tell us
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
