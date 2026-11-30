import Image from "next/image";
import aditya from "@/assets/speakers/tech/Aditya.png";
import anuvab from "@/assets/speakers/tech/Anuvab.jpg";
import agnibha from "@/assets/speakers/tech/agnibha.jpg";
import arka from "@/assets/speakers/tech/Arka.jpg";
import aditi from "@/assets/speakers/tech/Aditi.jpg";
import danish from "@/assets/speakers/tech/danish2.jpg";
import harshit from "@/assets/speakers/tech/Harshit.jpeg";
import nikhil from "@/assets/speakers/keynote/niks.jpg";
import rahul from "@/assets/speakers/tech/Rahul.jpeg";
import rajdeep from "@/assets/speakers/tech/Rajdeep.png";
import sudipta from "@/assets/speakers/tech/Sudipta.jpg";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export const metadata = {
  title: "Event Schedule | BSides Kolkata 2026",
  description:
    "Explore the two-day speaker schedule for BSides Kolkata 2026, December 4-5.",
};

const days = [
  {
    id: "day-1",
    label: "DAY 1",
    date: "Friday, 4th December 2026",
    sessions: [
      {
        time: "09:30 AM - 10:30 AM",
        type: "session",
        sessionTitle: "Inaugural Session & Opening Keynote",
        speakerName: "University of Calcutta Dignitaries & Guests",
        role: "University of Calcutta",
        talkTitle: "Opening Ceremony, Address & Keynote",
      },
      {
        time: "10:30 AM - 11:15 AM",
        type: "talk",
        speakerName: "Harshit Gupta",
        image: harshit,
        role: "Senior Product Security Engineer, Better World Tech (Zeta)",
        talkTitle:
          "One IDOR, Twenty-Six Siblings: Hunting Authorization Bugs as Families, Not Findings",
      },
      {
        time: "11:15 AM - 12:00 PM",
        type: "talk",
        speakerName: "Rahul Mishra",
        image: rahul,
        role: "Security Researcher, Quick Heal Technologies",
        talkTitle:
          "It Hides When You Look: Reverse Engineering a Python Malware Kit That Mines Crypto and Steals Data",
      },
      {
        time: "12:00 PM - 12:45 PM",
        type: "talk",
        speakerName: "Mohammed Danish Amber",
        image: danish,
        role: "Project Manager, Cognizant",
        talkTitle: "Did Your SOC See the Agent Go Rogue?",
      },
      {
        time: "12:45 PM - 01:00 PM",
        type: "break",
        sessionTitle: "Morning Wrap & Networking Buffer",
      },
      {
        time: "01:00 PM - 02:00 PM",
        type: "break",
        sessionTitle: "Lunch Break",
        speakerName: "Networking & Refreshments",
        talkTitle: "1 Hour Lunch Block",
      },
      {
        time: "02:00 PM - 02:45 PM",
        type: "talk",
        speakerName: "Rajdeep Das",
        image: rajdeep,
        role: "Research Fellow, IEM-UEM Kolkata",
        talkTitle: "From Broken Signatures to Quantum-Resilient DNS: Inside ABHED",
        note: "Scheduled from 2:00 PM onwards per speaker preference.",
      },
      {
        time: "02:45 PM - 03:30 PM",
        type: "talk",
        speakerName: "Dr. Agnibha Dutta (y0gi)",
        image: agnibha,
        role: "vCISO, Artelus AI",
        talkTitle:
          "Leaking on the Move: Investigating Multi-Vector API Flaws Exposing Millions of Automotive Records",
      },
      {
        time: "03:30 PM - 04:00 PM",
        type: "break",
        sessionTitle: "High Tea & Networking Break",
        speakerName: "Foyer Networking",
      },
      {
        time: "04:00 PM - 05:30 PM",
        type: "session",
        sessionTitle: "Day 1 Closing Track & Panel",
        speakerName: "Organizing Committee & Community Leads",
        talkTitle: "Community Announcements & Day 1 Wrap-up",
      },
    ],
  },
  {
    id: "day-2",
    label: "DAY 2",
    date: "Saturday, 5th December 2026",
    sessions: [
      {
        time: "09:30 AM - 10:30 AM",
        type: "talk",
        sessionTitle: "Day 2 Keynote Address",
        speakerName: "Nikhil Shrivastava (niksthehacker)",
        image: nikhil,
        role: "Founder of Security BSides Ahmedabad; speaker at GISEC, Black Hat USA, and DEFCON",
        talkTitle: "Keynote Address",
      },
      {
        time: "10:30 AM - 11:15 AM",
        type: "talk",
        speakerName: "Sudipta Pramanik",
        image: sudipta,
        role: "Senior Detection & Response Analyst, SentinelOne",
        talkTitle: "RMM Abuse: Legitimate Tools, Malicious Intent",
      },
      {
        time: "11:15 AM - 12:00 PM",
        type: "talk",
        speakerName: "Aditya Goswami",
        image: aditya,
        role: "IT Security Analyst II, TD Williamson India",
        talkTitle:
          "Temporal Regression Testing of Stateful SIEM Correlation Logic Through Deterministic Event Replay",
        note: "Scheduled on December 5th per speaker preference.",
      },
      {
        time: "12:00 PM - 12:45 PM",
        type: "talk",
        speakerName: "Arkaprabha Chakraborty",
        image: arka,
        role: "Senior Engineer, Qualcomm",
        talkTitle:
          "Decision Intelligence guided fuzzing for uncovering vulnerabilities at scale",
        note: "Scheduled on December 5th per speaker preference.",
      },
      {
        time: "12:45 PM - 01:00 PM",
        type: "break",
        sessionTitle: "Morning Wrap & Buffer",
      },
      {
        time: "01:00 PM - 02:00 PM",
        type: "break",
        sessionTitle: "Lunch Break",
        speakerName: "Networking & Refreshments",
        talkTitle: "1 Hour Lunch Block",
      },
      {
        time: "02:00 PM - 02:45 PM",
        type: "talk",
        speakerName: "Aditi Sharma",
        image: aditi,
        role: "R&D Engineer, Keysight Technologies",
        talkTitle:
          "The Decoder Gap: Exploiting Preprocessing Differentials in Multimodal Multi-Agent Systems",
        note: "Scheduled on December 5th per speaker preference.",
      },
      {
        time: "02:45 PM - 03:30 PM",
        type: "talk",
        speakerName: "Anuvab Chakravarty",
        image: anuvab,
        role: "R&D Engineer (AI Systems Researcher), Keysight Technologies",
        talkTitle:
          "The Safety Breadcrumbs: Signature-Based Detection of Hidden Guardrails in LLM Inference",
      },
      {
        time: "03:30 PM - 04:00 PM",
        type: "break",
        sessionTitle: "High Tea & Final Networking",
        speakerName: "Foyer Networking",
      },
      {
        time: "04:00 PM - 05:30 PM",
        type: "session",
        sessionTitle: "Valedictory & Awards Ceremony",
        speakerName: "Organizing Committee & Faculty",
        talkTitle: "Speaker Felicitation, Volunteer Recognition & Closing Remarks",
      },
    ],
  },
];

function ScheduleItem({ session }) {
  const isBreak = session.type === "break";

  return (
    <article
      className={`grid gap-4 rounded-2xl border p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] ${
        isBreak
          ? "border-white/10 bg-white/[0.03]"
          : "border-white/10 bg-gradient-to-r from-white/[0.07] to-white/[0.02]"
      }`}
    >
      <div className="md:border-r md:border-white/10 md:pr-4">
        <p className="text-sm font-bold text-[#eb4b19]">{session.time}</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
          {session.type === "talk"
            ? "Speaker session"
            : session.type === "break"
              ? "Break"
              : "Event session"}
        </p>
      </div>

      <div className="flex min-w-0 items-start gap-4">
        {session.image && (
          <Image
            src={session.image}
            alt={session.speakerName}
            width={80}
            height={80}
            className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/15 sm:h-20 sm:w-20"
          />
        )}
        <div className="min-w-0">
          {session.sessionTitle && (
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#eb4b19]">
              {session.sessionTitle}
            </p>
          )}
          <h3 className="text-lg font-semibold leading-snug text-white">
            {session.speakerName || session.sessionTitle}
          </h3>
          {session.role && (
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              {session.role}
            </p>
          )}
          {session.talkTitle && (
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              <span className="font-semibold text-white">Talk: </span>
              <span className="italic">{session.talkTitle}</span>
            </p>
          )}
          {session.note && (
            <p className="mt-2 text-xs text-[#f3a185]">{session.note}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function SchedulePage() {
  return (
    <main className="min-h-screen px-5 pb-20 pt-12 text-white sm:px-8 md:px-14 lg:px-20">
      <div>
              <Link href="/">
                <div className="flex items-center text-[#eb4b19] hover:text-[#ff5b29] cursor-pointer mb-7">
                  <FaArrowLeft className="mr-2" />
                  <span className="text-sm md:text-lg">Back to Home</span>
                </div>
              </Link>
            </div>

      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold tracking-[0.25em] text-[#eb4b19]">
            DECEMBER 4-5, 2026
          </p>
          <h1 className="font-[family-name:var(--font-protestG-regular)] text-4xl font-semibold sm:text-5xl">
            Event <span className="text-[#eb4b19]">Schedule</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            Two days of security talks, community sessions, and networking at
            BSides Kolkata 2026.
          </p>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Daily hours
              </p>
              <p className="mt-1 font-semibold">09:30 AM - 05:30 PM</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Talk slots
              </p>
              <p className="mt-1 font-semibold">45 min: 35 min + 10 min Q&amp;A</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Lunch
              </p>
              <p className="mt-1 font-semibold">01:00 PM - 02:00 PM</p>
            </div>
          </div>

          <nav aria-label="Schedule days" className="mt-7 flex justify-center gap-3">
            {days.map((day) => (
              <a
                key={day.id}
                href={`#${day.id}`}
                className="rounded-full border border-[#eb4b19]/40 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#eb4b19]/15"
              >
                {day.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="space-y-14">
          {days.map((day) => (
            <section key={day.id} id={day.id} className="scroll-mt-8">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-bold tracking-[0.2em] text-[#eb4b19]">
                    {day.label}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                    {day.date}
                  </h2>
                </div>
                <p className="text-sm text-white/50">09:30 AM - 05:30 PM</p>
              </div>
              <div className="space-y-3">
                {day.sessions.map((session) => (
                  <ScheduleItem key={session.time} session={session} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
