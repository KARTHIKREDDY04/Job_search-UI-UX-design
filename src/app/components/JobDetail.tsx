import { ArrowLeft, MapPin, Briefcase, Clock, DollarSign } from "lucide-react";

interface JobDetailProps {
  jobId: string;
  onBack: () => void;
  onApply: () => void;
}

const jobDetails = {
  "1": {
    title: "Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$80k - $120k",
    isRemote: true,
    matchPercentage: 85,
    about: [
      "We're looking for a talented Frontend Developer to join our growing team",
      "Work on exciting projects with modern technologies",
      "Collaborative environment with experienced engineers",
    ],
    responsibilities: [
      "Build and maintain responsive web applications using React",
      "Collaborate with designers to implement pixel-perfect UIs",
      "Write clean, maintainable, and well-documented code",
      "Participate in code reviews and team discussions",
      "Optimize applications for maximum speed and scalability",
    ],
    requirements: [
      "3+ years of experience with React and JavaScript",
      "Strong understanding of HTML, CSS, and modern web standards",
      "Experience with TypeScript is a plus",
      "Familiarity with Git and version control",
      "Excellent problem-solving and communication skills",
    ],
  },
};

export function JobDetail({ jobId, onBack, onApply }: JobDetailProps) {
  const job = jobDetails[jobId as keyof typeof jobDetails] || jobDetails["1"];

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[390px] mx-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 border-b border-[#f1f5f9]">
        <button onClick={onBack} className="mb-4 flex items-center gap-2 text-[#64748b] hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h2 className="text-[24px] font-semibold text-primary mb-1">{job.title}</h2>
        <p className="text-[#64748b] mb-4">{job.company}</p>

        <div className="flex items-center gap-3 flex-wrap mb-4">
          <div className="flex items-center gap-1 text-sm text-[#64748b]">
            <MapPin className="w-4 h-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-[#64748b]">
            <Briefcase className="w-4 h-4" />
            <span>{job.type}</span>
          </div>
          {job.isRemote && (
            <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm">
              Remote
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4 text-[#64748b]" />
          <span className="text-[#1e293b] font-medium">{job.salary}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6 space-y-6 overflow-y-auto">
        {/* Match Indicator */}
        <div className="bg-secondary/10 rounded-xl p-4 border border-secondary/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#1e293b] font-medium">Your match score</span>
            <span className="text-secondary font-semibold text-lg">{job.matchPercentage}%</span>
          </div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all"
              style={{ width: `${job.matchPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* About the Role */}
        <div>
          <h3 className="text-[18px] font-semibold text-[#1e293b] mb-3">About the role</h3>
          <ul className="space-y-2">
            {job.about.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#475569] leading-relaxed">
                <span className="text-secondary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Responsibilities */}
        <div>
          <h3 className="text-[18px] font-semibold text-[#1e293b] mb-3">Responsibilities</h3>
          <ul className="space-y-2">
            {job.responsibilities.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#475569] leading-relaxed">
                <span className="text-secondary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div>
          <h3 className="text-[18px] font-semibold text-[#1e293b] mb-3">Requirements</h3>
          <ul className="space-y-2">
            {job.requirements.map((item, index) => (
              <li key={index} className="flex gap-3 text-[#475569] leading-relaxed">
                <span className="text-secondary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sticky Apply Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#f1f5f9] px-6 py-4 max-w-[390px] mx-auto shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <button
          onClick={onApply}
          className="w-full h-[52px] bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm font-semibold"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}
