"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const videoBg = "/hero-bg-with-blackout.mp4";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          className="w-full h-full object-cover pointer-events-none"
        >
          <source src={videoBg} type="video/mp4" />
        </video>
        
        {/* Overlay: Adjust opacity (0.6) if you want the video brighter/darker */}
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 md:px-12">
        <div className="max-w-4xl mr-auto">
          
          <motion.h1 
            className="text-foreground mb-8 text-6xl md:text-8xl font-bold tracking-tight"
            // Rendered visible on the server: the H1 is the page's main text and
            // likely LCP element, so it must not wait for JavaScript to fade in.
            initial={false}
          >
            Technology That  
            <motion.span 
              className="block text-primary mt-2"
              initial={false}
            >
              Transforms Business
            </motion.span>
          </motion.h1>

          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          >
            <span className="block mb-2">
              No generic solutions.
            </span>
            Business automation, custom software and IT staffing for companies in Mumbai, Thane and across India. Plus two products: Clinic OS for clinics and Recruit AI for recruiters.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="enterprise" size="xl" className="text-lg px-8 py-6 w-full sm:w-auto" asChild>
                <Link href="/services">
                  Explore Our Services
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="outline" size="xl" className="text-lg px-8 py-6 w-full sm:w-auto" asChild>
                <Link href="/contact">Talk to us</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
