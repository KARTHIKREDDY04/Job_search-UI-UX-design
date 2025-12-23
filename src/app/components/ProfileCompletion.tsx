import { useState } from "react";
import { ChevronDown, Upload, X } from "lucide-react";

interface ProfileCompletionProps {
  onContinue: () => void;
}

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Product Manager",
  "Data Analyst",
];

const experienceLevels = ["Entry Level", "1-2 years", "3-5 years", "5+ years"];

const availableSkills = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Python",
  "CSS",
  "HTML",
  "UI/UX",
  "Figma",
  "Git",
];

export function ProfileCompletion({ onContinue }: ProfileCompletionProps) {
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const progress = 60;

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[390px] mx-auto">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="mb-6">
          <div className="h-2 bg-[#f1f5f9] rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">{progress}% complete</p>
        </div>
        <h2 className="text-[28px] font-semibold text-primary">Complete your profile</h2>
        <p className="text-[#64748b] mt-1">Help us find the perfect jobs for you</p>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-6 pb-24 space-y-6">
        {/* Role Selection */}
        <div>
          <label className="block mb-3 text-[#1e293b]">What role are you looking for?</label>
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="w-full h-[52px] bg-input-background rounded-xl px-4 flex items-center justify-between text-left"
            >
              <span className={selectedRole ? "text-[#1e293b]" : "text-[#94a3b8]"}>
                {selectedRole || "Select a role"}
              </span>
              <ChevronDown className="w-5 h-5 text-[#64748b]" />
            </button>
            {showRoleDropdown && (
              <div className="absolute w-full mt-2 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-10">
                {roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setSelectedRole(role);
                      setShowRoleDropdown(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-[#f8fafc] text-[#1e293b] border-b border-[#f1f5f9] last:border-b-0"
                  >
                    {role}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block mb-3 text-[#1e293b]">Experience level</label>
          <div className="flex flex-wrap gap-2">
            {experienceLevels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedExperience(level)}
                className={`px-5 h-[44px] rounded-full border-2 transition-colors ${
                  selectedExperience === level
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-[#475569] border-[#e2e8f0] hover:border-primary/30"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-3 text-[#1e293b]">Your skills</label>
          <div className="flex flex-wrap gap-2">
            {availableSkills.map((skill) => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-4 h-[38px] rounded-full border-2 flex items-center gap-2 transition-colors ${
                  selectedSkills.includes(skill)
                    ? "bg-secondary/10 text-secondary border-secondary"
                    : "bg-white text-[#475569] border-[#e2e8f0] hover:border-secondary/30"
                }`}
              >
                {skill}
                {selectedSkills.includes(skill) && <X className="w-3 h-3" />}
              </button>
            ))}
          </div>
        </div>

        {/* Resume Upload */}
        <div>
          <label className="block mb-3 text-[#1e293b]">
            Resume <span className="text-[#94a3b8]">(optional)</span>
          </label>
          <button className="w-full h-[100px] border-2 border-dashed border-[#cbd5e1] rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-[#fafbfc] transition-colors">
            <Upload className="w-6 h-6 text-[#64748b]" />
            <span className="text-[#64748b]">Upload PDF or DOC</span>
          </button>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#f1f5f9] px-6 py-4 max-w-[390px] mx-auto">
        <button
          onClick={onContinue}
          disabled={!selectedRole || !selectedExperience || selectedSkills.length === 0}
          className="w-full h-[52px] bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
