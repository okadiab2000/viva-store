import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaUsers,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";
import { useState } from "react";

type Job = {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
};

const openPositions: Job[] = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Ismailia, Egypt / Remote",
    type: "Full-Time",
    description:
      "We are looking for an experienced Full-Stack Developer proficient in React, TypeScript, and Supabase to help scale our e-commerce platform.",
  },
  {
    id: 2,
    title: "UI/UX Product Designer",
    department: "Design",
    location: "Ismailia, Egypt",
    type: "Full-Time",
    description:
      "Shape the future of ViVA's user experience by designing intuitive, modern, and delightful interfaces for web and mobile applications.",
  },
  {
    id: 3,
    title: "E-Commerce Operations Specialist",
    department: "Operations",
    location: "Ismailia, Egypt",
    type: "Full-Time",
    description:
      "Coordinate with merchants and suppliers, manage inventory workflows, and ensure seamless order fulfillment operations.",
  },
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [applicantName, setApplicantName] = useState("");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob(null);
      setApplicantName("");
    }, 4000);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Join Our Team
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Careers at ViVA
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          Help us build the future of online shopping. We are always looking for
          passionate, talented, and driven individuals to join our growing
          family.
        </p>
      </div>

      {/* Why Join Us Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaRocket />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Fast-Paced Growth
          </h3>
          <p className="text-xs text-gray-500">
            Work on impactful projects that directly scale our platform and
            reach thousands of users.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaUsers />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Collaborative Culture
          </h3>
          <p className="text-xs text-gray-500">
            A friendly, inclusive, and supportive environment where your ideas
            truly matter.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaLightbulb />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Innovation First
          </h3>
          <p className="text-xs text-gray-500">
            Encouraged to experiment with modern tech stacks, clean
            architecture, and creative solutions.
          </p>
        </div>
      </div>

      {/* Open Positions */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-12">
        <h2 className="text-xl font-black text-[#0b3d2e] mb-6 flex items-center gap-2">
          <FaBriefcase className="text-emerald-600 text-base" />
          Open Positions
        </h2>

        <div className="space-y-4">
          {openPositions.map((job) => (
            <div
              key={job.id}
              className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                  {job.department}
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-1">
                  {job.title}
                </h3>
                <p className="text-xs text-gray-500 max-w-xl">
                  {job.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-400 pt-2">
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-gray-400" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-gray-400" /> {job.type}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedJob(job)}
                className="self-start md:self-center shrink-0 px-5 py-2.5 rounded-xl bg-[#0b3d2e] text-white font-bold text-xs hover:bg-[#0f523d] transition shadow-sm cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal Form (When a job is selected) */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative animate-fade-in">
            <h3 className="text-lg font-black text-[#0b3d2e] mb-1">
              Apply for {selectedJob.title}
            </h3>
            <p className="text-xs text-gray-400 mb-6">
              {selectedJob.department} • {selectedJob.location}
            </p>

            {submitted ? (
              <div className="p-4 rounded-xl bg-green-50 text-green-700 text-xs font-bold text-center">
                Thank you, {applicantName || "Applicant"}! Your application has
                been submitted successfully. We will get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-600 uppercase">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-600 uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-600 uppercase">
                    Resume / CV Link (LinkedIn or Portfolio)
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/your-profile"
                    className="rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-600 font-bold text-xs hover:bg-gray-200 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0b3d2e] text-white font-bold text-xs hover:bg-[#0f523d] transition shadow-md"
                  >
                    <FaPaperPlane className="text-[10px]" />
                    <span>Submit Application</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
