import { Home, Bookmark, CheckCircle, User, MapPin, DollarSign } from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  isRemote: boolean;
}

interface JobListingsProps {
  onJobClick: (jobId: string) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const mockJobs: Job[] = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$80k - $120k",
    isRemote: true,
  },
  {
    id: "2",
    title: "UI/UX Designer",
    company: "DesignHub",
    location: "New York, NY",
    type: "Full-time",
    salary: "$70k - $100k",
    isRemote: false,
  },
  {
    id: "3",
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$90k - $130k",
    isRemote: true,
  },
  {
    id: "4",
    title: "Product Designer",
    company: "Innovation Labs",
    location: "Seattle, WA",
    type: "Contract",
    salary: "$85k - $115k",
    isRemote: true,
  },
  {
    id: "5",
    title: "React Developer",
    company: "WebSolutions Co.",
    location: "Remote",
    type: "Full-time",
    salary: "$75k - $110k",
    isRemote: true,
  },
];

export function JobListings({ onJobClick, activeTab, onTabChange }: JobListingsProps) {
  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col max-w-[390px] mx-auto pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">👋</span>
          <h2 className="text-[24px] font-semibold text-primary">Hi there</h2>
        </div>
        <p className="text-[#64748b]">Let's find your next opportunity</p>
      </div>

      {/* Job Cards */}
      <div className="px-6 py-6">
        <h3 className="mb-4 text-[#1e293b] font-semibold">Recommended jobs for you</h3>
        <div className="space-y-4">
          {mockJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-[#f1f5f9] hover:shadow-md transition-shadow"
            >
              <div className="mb-4">
                <h4 className="text-[18px] font-semibold text-[#1e293b] mb-1">{job.title}</h4>
                <p className="text-[#64748b] mb-3">{job.company}</p>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {job.isRemote && (
                    <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm">
                      Remote
                    </span>
                  )}
                  <span className="px-3 py-1 bg-[#f1f5f9] text-[#475569] rounded-full text-sm">
                    {job.type}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-[#64748b] mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onJobClick(job.id)}
                className="w-full h-[44px] bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#f1f5f9] px-6 py-3 max-w-[390px] mx-auto">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onTabChange("home")}
            className={`flex flex-col items-center gap-1 py-2 px-4 ${
              activeTab === "home" ? "text-primary" : "text-[#94a3b8]"
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => onTabChange("saved")}
            className={`flex flex-col items-center gap-1 py-2 px-4 ${
              activeTab === "saved" ? "text-primary" : "text-[#94a3b8]"
            }`}
          >
            <Bookmark className="w-6 h-6" />
            <span className="text-xs">Saved</span>
          </button>
          <button
            onClick={() => onTabChange("applied")}
            className={`flex flex-col items-center gap-1 py-2 px-4 ${
              activeTab === "applied" ? "text-primary" : "text-[#94a3b8]"
            }`}
          >
            <CheckCircle className="w-6 h-6" />
            <span className="text-xs">Applied</span>
          </button>
          <button
            onClick={() => onTabChange("profile")}
            className={`flex flex-col items-center gap-1 py-2 px-4 ${
              activeTab === "profile" ? "text-primary" : "text-[#94a3b8]"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
