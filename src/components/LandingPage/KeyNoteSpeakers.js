"use client";

import React, { useRef, useEffect } from "react";
import SpeackerCard from "../SpeackerCard";
import niks from "@/assets/speakers/keynote/niks.jpeg";
import idg from "@/assets/speakers/keynote/idg.jpeg";
import amlan from "@/assets/speakers/keynote/Amlan.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const KeyNoteSpeakers = () => {
  const topPRef = useRef(null);
  const h1Ref = useRef(null);
  const bottomPRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: topPRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        scrub: 1,
      },
    });

    // Animate top paragraph and header
    tl.fromTo(
      topPRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
      .fromTo(
        h1Ref.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        bottomPRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      );

    // Animate each card with delay and scroll trigger
    cardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay: index * 0.1, // Delay for each card
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            scrub: 1,
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  const speakers = [
    {
      image: amlan,
      text: "Prof. (Dr.) Amlan Chakrabarti",
      desc: "Lightning Talk\nDirector,\nA.K. Choudhury School of Information Technology\nUniversity of Calcutta, India",
      topic:
        "Evolution of Cryptography, AI Security & Post-Quantum Defense (PQC)",
    },
    {
      image: idg,
      text: "Indranil Das Gupta",
      desc: "CTO & Founder @ L2C2 Technologies | Co-founded ILUG-CAL (Indian Linux User Group – Kolkata) in 1999 |Core Contributions: Koha ILS (Release Team & top Asian contributor), Ankur Bangla, OpenOffice.org, GNOME Desktop, DSpace, and Wikimedia Foundation",
      linkedInHandle: "https://www.linkedin.com/in/indranil-das-gupta-1178481/",
    },
    {
      image: niks,
      text: "Nikhil Shrivastava (niksthehacker)",
      desc: "Founder of Security BSides Ahmedabad | Most Trusted Hacker at RSA in 2019 and Legend Hacker by Synack in 2021 | Speaker @ GISEC, Black Hat USA, and DEFCON",
      twitterHandle: "https://x.com/niksthehacker?lang=en",
      linkedInHandle: "https://in.linkedin.com/in/nikhilksrivastava",
    },
  ];

  const renderSpeakerCard = (speaker, index) => (
    <div
      key={index}
      ref={(el) => (cardRefs.current[index] = el)}
      className="w-full md:w-[calc(50%-1.75rem)] xl:w-[calc(33.333%-2.34rem)]"
    >
      <SpeackerCard
        imagePath={speaker.image}
        text={speaker.text}
        desc={speaker.desc}
        topic={speaker.topic}
        isAnnounced
        {...(speaker.linkedInHandle && {
          linkedInHandle: speaker.linkedInHandle,
        })}
        {...(speaker.faceBookhandle && {
          faceBookhandle: speaker.faceBookhandle,
        })}
        {...(speaker.twitterHandle && {
          twitterHandle: speaker.twitterHandle,
        })}
        {...(speaker.instaHandle && { instaHandle: speaker.instaHandle })}
      />
    </div>
  );

  return (
    <div
      id="speakers"
      className="h-auto px-7 md:px-14 lg:px-28 py-14 flex flex-col items-center text-center"
    >
      <p ref={topPRef} className="text-base text-[#eb4b19] mb-5 font-semibold">
        SPEAKERS
      </p>
      <h1
        ref={h1Ref}
        className="text-4xl text-white font-semibold mb-3 font-[family-name:var(--font-protestG-regular)]"
      >
        Meet <span className="text-[#eb4b19]">Keynotes</span> Speakers
      </h1>
      {/* <p ref={bottomPRef} className="text-[#e6e6e682]">
        Amet minim mollit non deserunt ullamco est sit aliqua dolor
        <br className="hidden md:block" /> do amet sint. Velit officia consequat
        duis enim velit mollit.
      </p> */}

      {/* Speaker Cards Section */}
      <div className="mt-10 flex w-full max-w-6xl flex-col items-center gap-8 md:gap-14">
        <div className="flex w-full justify-center">
          {renderSpeakerCard(speakers[0], 0)}
        </div>
        <div className="flex w-full flex-wrap justify-center gap-8 md:gap-14">
          {speakers.slice(1).map((speaker, index) =>
            renderSpeakerCard(speaker, index + 1)
          )}
        </div>
      </div>
    </div>
  );
};

export default KeyNoteSpeakers;
