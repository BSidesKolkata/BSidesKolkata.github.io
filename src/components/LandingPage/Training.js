"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import debraj from "@/assets/teams/Debraj.png";
import debanjan from "@/assets/trainers/debanjan.png";
import akash from "@/assets/trainers/Akash.jpeg";
import romit from "@/assets/trainers/Romit.jpg";
import debjit from "@/assets/trainers/debjit.jpg";

gsap.registerPlugin(ScrollTrigger);

const room1Tracks = [
  {
    label: "Track 1",
    trainer: {
      name: "Debanjan Saha",
      initials: "DS",
      image: debanjan,
      role: "IoT & Hardware Security Researcher  @ BugFox Security",
      linkedInHandle: "https://www.linkedin.com/in/debanjansaha360/",
    },
    topic: "IoT Security and Real-World Hardware Security Assessment.",
  },
  {
    label: "Track 2",
    trainer: {
      name: "Debjeet Banerjee",
      initials: "DB",
      image: debjit,
      role: "Malware Developer @ Black Hills Information Security",
      //linkedInHandle: " ",
    },
    topic: "He curate malware and tools for testers, publishes research, discovers new bypasses and creates automation pipelines. ExConsultant with Certus and a Researcher with Payatu.",
  },
];

const room2Trainers = [
  {
    name: "Debraj Dey",
    initials: "DD",
    image: debraj,
    role: "Senior Threat Intelligence Researcher @ Arctic Wolf Networks | Deception Technology Adversary Research",
    linkedInHandle: "https://www.linkedin.com/in/0d3yd3b/",
  },
  {
    name: "Akash Majumder",
    initials: "AM",
    image: akash,
    role: "Lead Engineer @ Concentrix | SOC Engineering & AI-Driven Security Automation",
    linkedInHandle: "https://www.linkedin.com/in/akashmajumder200/",
  },
  {
    name: "Romit (Kumar) Bakshi",
    initials: "RB",
    image: romit,
    role: "Associate Security (SOC) Analyst | SOC, SIEM, SOAR",
    linkedInHandle: "https://www.linkedin.com/in/romit-bakshi/",
  },
];

function TrainerCard({ trainer, topic }) {
  return (
    <article className="rounded-xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-center gap-3">
        {trainer.image ? (
          <Image
            src={trainer.image}
            alt={`Photo of ${trainer.name}`}
            width={72}
            height={72}
            className="h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-white/15"
          />
        ) : (
          <div
            role="img"
            aria-label={`${trainer.name} photo placeholder`}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#eb4b19]/30 bg-[#eb4b19]/10 text-lg font-bold text-[#eb4b19]"
          >
            {trainer.initials}
          </div>
        )}
        <div className="min-w-0 text-left">
          <h4 className="text-base font-semibold leading-snug text-white">
            {trainer.name}
          </h4>
          {trainer.role && (
            <p className="mt-1 text-sm leading-relaxed text-white/65">
              {trainer.role}
            </p>
          )}
          {trainer.linkedInHandle && (
            <Link
              href={trainer.linkedInHandle}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-medium text-[#eb4b19] underline underline-offset-2 hover:text-orange-300"
            >
              LinkedIn
            </Link>
          )}
        </div>
      </div>
      {topic && (
        <p className="mt-4 border-t border-white/10 pt-3 text-left text-sm leading-relaxed text-white/70">
          <span className="font-semibold text-[#eb4b19]">Topic: </span>
      <span className="font-bold text-white">{topic}</span>
        </p>
      )}
    </article>
  );
}

const Training = () => {
  const headingRef = useRef(null);
  const roomRefs = useRef([]);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      roomRefs.current.forEach((room, index) => {
        gsap.fromTo(
          room,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: room,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => context.revert();
  }, []);

  return (
    <section className="flex h-auto flex-col items-center px-5 py-14 text-center md:px-14 lg:px-28">
      <div ref={headingRef}>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#eb4b19]">
          FREE WORKSHOPS
        </p>
        <h2 className="mb-3 font-[family-name:var(--font-protestG-regular)] text-4xl font-semibold text-white">
          Free <span className="text-[#eb4b19]">Workshop / Training</span>
        </h2>
        <p className="text-[#e6e6e682]">
          Exclusive free training sessions for attendees this year. Choose a hands-on training session in Room 1 or Room 2.
        </p>
      </div>

      <div className="my-10 grid w-full max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8">
        <section
          ref={(element) => {
            roomRefs.current[0] = element;
          }}
          aria-labelledby="room-1-heading"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        >
          <div className="mb-5 text-left">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#eb4b19]">
              WORKSHOP ROOM
            </p>
            <h3
              id="room-1-heading"
              className="mt-1 text-2xl font-semibold text-white"
            >
              Room 1
            </h3>
          </div>

          <div className="space-y-4">
            {room1Tracks.map((track) => (
              <div
                key={track.label}
                className="rounded-xl border border-white/10 bg-black/30 p-4"
              >
                <p className="mb-3 text-left text-xs font-bold uppercase tracking-[0.16em] text-[#eb4b19]">
                  {track.label}
                </p>
                {track.comingSoon ? (
                  <p className="py-4 text-left text-lg font-semibold text-white/70">
                    Announcing soon
                  </p>
                ) : (
                  <TrainerCard trainer={track.trainer} topic={track.topic} />
                )}
              </div>
            ))}
          </div>
        </section>

        <section
          ref={(element) => {
            roomRefs.current[1] = element;
          }}
          aria-labelledby="room-2-heading"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        >
          <div className="mb-5 text-left">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#eb4b19]">
              WORKSHOP ROOM
            </p>
            <h3
              id="room-2-heading"
              className="mt-1 text-2xl font-semibold text-white"
            >
              Room 2
            </h3>
            <p className="mt-3 text-left text-sm font-semibold leading-relaxed text-white/80">
              From Intel to Alert
Threat Intelligence-Augmented Detection Engineering & Threat Hunting Detect, Hunt, Repeat: Building the Modern Defense Loop (Emphasizes the continuous feedback cycle between the three pillars)
            </p>
          </div>

          <div className="space-y-3">
            {room2Trainers.map((trainer) => (
              <TrainerCard key={trainer.name} trainer={trainer} />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Training;
