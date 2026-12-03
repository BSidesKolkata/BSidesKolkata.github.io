import Image from "next/image";
import aditya from "@/assets/speakers/tech/Aditya.png";
import anuvab from "@/assets/speakers/tech/Anuvab.jpg";
import agnibha from "@/assets/speakers/tech/agnibha.jpg";
import arka from "@/assets/speakers/tech/Arka.jpg";
import aditi from "@/assets/speakers/tech/Aditi.jpg";
import kumarA from "@/assets/speakers/tech/KumarA.jpg";
import danish from "@/assets/speakers/tech/danish2.jpg";
import harshit from "@/assets/speakers/tech/Harshit.jpeg";
import nikhil from "@/assets/speakers/keynote/niks.jpg";
import indranil from "@/assets/speakers/keynote/idg.jpeg";
import sabuj from "@/assets/teams/SKCsir.jpeg";
import rahul from "@/assets/speakers/tech/Rahul.jpeg";
import rajdeep from "@/assets/speakers/tech/Rajdeep.png";
import sudipta from "@/assets/speakers/tech/Sudipta.jpg";
import debanjan from "@/assets/trainers/debanjan.png";
import debjit from "@/assets/trainers/debjit.jpg";
import debraj from "@/assets/teams/Debraj.png";
import akash from "@/assets/trainers/Akash.jpeg";
import romit from "@/assets/trainers/Romit.jpg";
import amlan from "@/assets/speakers/keynote/Amlan.png";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export const metadata = {
  title: "Event Schedule | BSides Kolkata 2026",
  description:
    "Explore the three-day speaker schedule for BSides Kolkata 2026, December 4-6. Day 3 workshops at IEM.",
};

const days = [
  {
    id: "day-1",
    label: "DAY 1",
    date: "Friday, 4th December 2026",
    sessions: [
      { time: "10:30 AM - 10:45 AM", type: "break", sessionTitle: "Registration", speakerName: "Check-in & Delegate Collection", talkTitle: "Welcome desk opens" },
      { time: "10:45 AM - 11:00 AM", type: "session", sessionTitle: "Inaugural Address", speakerName: "Prof. (Dr.) Sabuj Kumar Chaudhuri", image: sabuj, role: "Head, IPR Cell & Dept. of Lib. Sci., University of Calcutta", talkTitle: "Opening Remarks & Academic-Industry Synergy" },
      { time: "11:00 AM - 11:40 AM", type: "talk", sessionTitle: "Day 1 Keynote", speakerName: "Indranil Das Gupta", image: indranil, role: "FOSS Pioneer & CTO, L2C2 Tech", talkTitle: "30 Years of FOSS & Linux: Cybersecurity, Open Source & Digital Privacy" },
      { time: "11:40 AM - 11:45 AM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "11:45 AM - 12:20 PM", type: "talk", sessionTitle: "Technical Track 1", speakerName: "Harshit Gupta", image: harshit, role: "Sr. Product Security Engineer, Better World Tech", talkTitle: "One IDOR, Twenty-Six Siblings: Hunting Authorization Bugs as Families, Not Findings" },
      { time: "12:20 PM - 12:25 PM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "12:25 PM - 01:00 PM", type: "talk", sessionTitle: "Technical Track 2", speakerName: "Rahul Mishra", image: rahul, role: "Security Researcher, Quick Heal", talkTitle: "It Hides When You Look: Reverse Engineering a Python Malware Kit That Mines Crypto & Steals Data" },
      { time: "01:00 PM - 01:05 PM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "01:05 PM - 01:40 PM", type: "talk", sessionTitle: "Technical Track 3", speakerName: "Mohammed Danish Amber", image: danish, role: "Project Manager, Cognizant", talkTitle: "Did Your SOC See the Agent Go Rogue?" },
      {
        time: "01:40 PM - 02:40 PM",
        type: "break",
        sessionTitle: "Lunch Break",
        speakerName: "Networking & Refreshments",
        talkTitle: "1 Hour Lunch Block",
      },
      { time: "02:50 PM - 03:25 PM", type: "talk", sessionTitle: "Lightning Talk", speakerName: "Prof. (Dr.) Amlan Chakrabarti", image: amlan, role: "Director, A.K. Choudhury School of Information Technology, University of Calcutta, India", talkTitle: "Evolution of Cryptography, AI Security & Post-Quantum Defense (PQC)" },
      { time: "03:25 PM - 04:00 PM", type: "talk", sessionTitle: "Technical Track 4", speakerName: "Sudipta Pramanik", image: sudipta, role: "Sr. Detection & Response Analyst, SentinelOne", talkTitle: "RMM Abuse: Legitimate Tools, Malicious Intent" },
      { time: "04:00 PM - 04:05 PM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "04:05 PM - 04:40 PM", type: "talk", sessionTitle: "Technical Track 5", speakerName: "Dr. Agnibha Dutta (y0gi)", image: agnibha, role: "vCISO, Artelus AI", talkTitle: "Leaking on the Move: Investigating Multi-Vector API Flaws Exposing Millions of Automotive Records" },
      { time: "04:40 PM - 05:10 PM", type: "break", sessionTitle: "High Tea", speakerName: "Foyer Networking", talkTitle: "Networking Break" },
      { time: "05:10 PM - 06:55 PM", type: "session", sessionTitle: "Community Track", speakerName: "Organizing Team & Community Leads", talkTitle: "Cross-Community Panel & Day 1 Wrap-up" },
    ],
  },
  {
    id: "day-2",
    label: "DAY 2",
    date: "Saturday, 5th December 2026",
    sessions: [
      { time: "10:30 AM - 10:45 AM", type: "break", sessionTitle: "Registration", speakerName: "Check-in & Delegate Collection", talkTitle: "Welcome desk opens" },
      { time: "10:45 AM - 11:25 AM", type: "talk", sessionTitle: "Day 2 Keynote", speakerName: "Nikhil Srivastava", image: nikhil, role: "Founder, BSides Ahmedabad", talkTitle: "Building Grassroots Security Communities & Offensive Research Lessons" },
      { time: "11:25 AM - 11:30 AM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "11:30 AM - 12:10 PM", type: "break", sessionTitle: "Morning Buffer", speakerName: "Networking & Session Preparation", talkTitle: "40-Minute Buffer" },
      { time: "12:10 PM - 12:45 PM", type: "talk", sessionTitle: "Technical Track 2", speakerName: "Aditya Goswami", image: aditya, role: "IT Security Analyst II, TD Williamson", talkTitle: "Temporal Regression Testing of Stateful SIEM Correlation Logic Through Deterministic Event Replay" },
      { time: "12:45 PM - 12:50 PM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "12:50 PM - 01:25 PM", type: "talk", sessionTitle: "Technical Track 3", speakerName: "Arkaprabha Chakraborty", image: arka, role: "Senior Engineer, Qualcomm", talkTitle: "Decision Intelligence Guided Fuzzing for Uncovering Vulnerabilities at Scale" },
      { time: "01:25 PM - 02:15 PM", type: "break", sessionTitle: "Morning Wrap & Buffer", speakerName: "Networking & Session Q&A" },
      {
        time: "02:15 PM - 03:15 PM",
        type: "break",
        sessionTitle: "Lunch Break",
        speakerName: "Networking & Refreshments",
        talkTitle: "1 Hour Lunch Block",
      },
      { time: "03:15 PM - 03:50 PM", type: "talk", sessionTitle: "Technical Track 4", speakerName: "Aditi Sharma & Kumar Aditya", images: [aditi, kumarA], role: "Keysight Technologies", talkTitle: "The Decoder Gap: Exploiting Preprocessing Differentials in Multimodal Multi-Agent Systems" },
      { time: "03:50 PM - 03:55 PM", type: "break", sessionTitle: "Transition Break", speakerName: "5-Minute Speaker Transition" },
      { time: "03:55 PM - 04:30 PM", type: "talk", sessionTitle: "Technical Track 5", speakerName: "Anuvab Chakravarty & Kumar Aditya", images: [anuvab, kumarA], role: "Keysight Technologies", talkTitle: "The Safety Breadcrumbs: Signature-Based Detection of Hidden Guardrails in LLM Inference" },
      { time: "04:30 PM - 05:05 PM", type: "talk", sessionTitle: "Technical Track 6", speakerName: "Rajdeep Das", image: rajdeep, role: "Research Fellow, IEM-UEM", talkTitle: "From Broken Signatures to Quantum-Resilient DNS: Inside ABHED" },
      { time: "05:05 PM - 06:45 PM", type: "session", sessionTitle: "Valedictory", speakerName: "CU Faculty & BSides Kolkata Team", talkTitle: "Felicitation of Speakers, Volunteer Awards & Closing Ceremony" },
    ],
  },
  {
    id: "day-3",
    label: "DAY 3",
    date: "Sunday, 6th December 2026",
    venue: "IEM - Institute of Engineering & Management",
    sessions: [
      { time: "09:30 AM - 09:45 AM", type: "break", sessionTitle: "Registration", speakerName: "Check-in & Delegate Collection", talkTitle: "Welcome desk opens" },
      { time: "10:00 AM - 01:00 PM", type: "workshop", sessionTitle: "Workshop Room 1", speakerName: "Debanjan Saha", image: debanjan, role: "IoT & Hardware Security Researcher @ BugFox Security", talkTitle: "IoT Security and Real-World Hardware Security Assessment (Part 1)" },
      { time: "10:00 AM - 01:00 PM", type: "workshop", sessionTitle: "Workshop Room 2", speakerName: "Debraj Dey, Akash Majumder & Romit Bakshi", images: [debraj, akash, romit], role: "Threat Intelligence & SOC/SIEM", talkTitle: "Combined Workshop: Detection Engineering, Threat Hunting & Modern Defense Loop (Part 1)" },
      { time: "01:00 PM - 02:00 PM", type: "break", sessionTitle: "Lunch Break", speakerName: "Networking & Refreshments", talkTitle: "1 Hour Lunch Block" },
      { time: "02:00 PM - 04:00 PM", type: "workshop", sessionTitle: "Workshop Room 1", speakerName: "Debjeet Banerjee", image: debjit, role: "Malware Developer @ Black Hills Information Security", talkTitle: "Malware Workshop (Part 2)" },
      { time: "02:00 PM - 04:00 PM", type: "workshop", sessionTitle: "Workshop Room 2", speakerName: "Debraj Dey, Akash Majumder & Romit Bakshi", images: [debraj, akash, romit], role: "Threat Intelligence & SOC/SIEM", talkTitle: "Combined Workshop: Detection Engineering, Threat Hunting & Modern Defense Loop (Part 2)" },
      { time: "04:00 PM - 04:15 PM", type: "session", sessionTitle: "Day 3 Wrap-up", speakerName: "BSides Kolkata Team", talkTitle: "Workshop Feedback, Certificates & Closing Remarks" },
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
            : session.type === "workshop"
              ? "Workshop"
              : session.type === "break"
                ? "Break"
                : "Event session"}
        </p>
      </div>

      <div className="flex min-w-0 items-start gap-4">
        {(session.images || (session.image ? [session.image] : [])).length > 0 && (
          <div className="flex shrink-0 -space-x-3">
            {(session.images || [session.image]).map((speakerImage, index) => (
              <Image
                key={index}
                src={speakerImage}
                alt={session.speakerName}
                width={80}
                height={80}
                className="h-16 w-16 rounded-xl object-cover ring-2 ring-[#171717] sm:h-20 sm:w-20"
              />
            ))}
          </div>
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
            DECEMBER 4-6, 2026
          </p>
          <h1 className="font-[family-name:var(--font-protestG-regular)] text-4xl font-semibold sm:text-5xl">
            Event <span className="text-[#eb4b19]">Schedule</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            Three days of security talks, community sessions, and hands-on
            workshops at BSides Kolkata 2026. Days 1-2 at Chandramukhi
            Kadambini Hall, Central Library, University of Calcutta. Day 3
            workshops at IEM. No food is provided on Day 3; short breaks
            will be observed between sessions.
          </p>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Daily hours
              </p>
              <p className="mt-1 font-semibold">10:30 AM - 06:55 PM</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Talk slots
              </p>
              <p className="mt-1 font-semibold">35 minutes per technical talk</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Lunch
              </p>
              <p className="mt-1 font-semibold">01:40 PM - 02:40 PM</p>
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
                  {day.venue && (
                    <p className="mt-1 text-xs font-semibold text-[#eb4b19]">
                      {day.venue}
                    </p>
                  )}
                </div>
                <p className="text-sm text-white/50">
                  {day.id === "day-1" ? "10:30 AM - 06:55 PM" : "10:30 AM - 06:45 PM"}
                </p>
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
