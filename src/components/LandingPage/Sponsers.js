"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gdg from "@/assets/sponsers/GDGwhite.png";
import aiclub from "@/assets/sponsers/AI_Club.jpg";
import digi from "@/assets/sponsers/digi.png";
import cu from "@/assets/sponsers/cu.jpeg";
import ipr from "@/assets/sponsers/ipr.jpeg";
import iem from "@/assets/sponsers/iem.jpeg";
import uem from "@/assets/sponsers/uem.jpeg";
import iit from "@/assets/sponsers/iit.jpg";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const sponsorCategories = {
  COLLABORATORS: [
    { name: "CU", image: cu },
    { name: "IPR", image: ipr },
    { name: "IEM", image: iem },
    { name: "UEM", image: uem },
    { name: "IIT", image: iit },
  ],
  "SPONSORS": [
    { name: "Digi", image: digi }
  ],
  "COMMUNITY PARTNERS": [
    { name: "GDG", image: gdg },
    { name: "AI Club", image: aiclub },
  ],
};

const Sponsers = () => {
  const h1SponserRef = useRef(null);
  const sectionRefs = useRef([]);
  const topPSRef = useRef(null);
  const topSubRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: h1SponserRef.current,
        start: "top 90%",
        end: "bottom 60%",
        toggleActions: "play none none none",
        scrub: 1,
      },
    });

    tl.fromTo(topPSRef.current, { y: 30, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    })
      .fromTo(
        topSubRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
      .fromTo(
        h1SponserRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
      .fromTo(
        sectionRefs.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      id="sponsers"
      className="h-auto px-4 md:px-14 lg:px-28 py-14 flex flex-col items-center text-center"
    >
      {" "}
      <p
        ref={topPSRef}
        className="text-base text-[#eb4b19] mb-10 font-semibold"
      >
        SPONSORS
      </p>
      <div className="bg-[#1A1A1A] w-full rounded-3xl">
        <p
          ref={topSubRef}
          className="text-white text-opacity-90 text-base md:text-lg mt-10 px-2 md:px-12 mb-4"
        >
          BSides Kolkata is proud to partner with industry-leading sponsors who
          share our commitment to advancing cybersecurity knowledge and
          innovation. Our sponsors play a vital role in making this event a
          reality, enabling us to create a platform for learning, networking,
          and exploration.
        </p>
        <h1
          ref={h1SponserRef}
          className="px-4 pt-8 text-3xl text-white font-semibold font-[family-name:var(--font-protestG-regular)]"
        >
          Our <span className="text-[#eb4b19]">Sponsors</span> and Partners
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-10 py-10">
          {Object.entries(sponsorCategories).map(([category, partners], index) => (
            <section
              ref={(el) => (sectionRefs.current[index] = el)}
              key={category}
              className={`flex min-w-0 flex-col items-center ${
                index > 0 ? "border-t border-white/20 pt-8 md:border-l md:border-t-0 md:pt-0 md:pl-8" : ""
              }`}
            >
              <h2 className="mb-6 text-xl font-semibold text-white">
                {category}
              </h2>
              {partners.length > 0 ? (
                <div
                  className={`grid w-full items-center gap-4 ${
                    category === "COLLABORATORS"
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {partners.map(({ name, image }) => (
                    <div
                      key={name}
                      className="flex h-28 w-full items-center justify-center"
                    >
                      <Image
                        src={image}
                        alt={name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-xl text-white/70">
                  Coming soon...
                </p>
              )}
            </section>
          ))}
        </div>
      </div>      
      <Link href="/sponser-us" className="bg-primarybgimage w-fit mt-10 cursor-pointer text-white text-lg px-5 py-2 rounded-xl shadow-primaryshadow transition-shadow duration-100 ease-in-out flex items-center justify-center">
        Sponser Us
      </Link>
    </div>
  );
};

export default Sponsers;
