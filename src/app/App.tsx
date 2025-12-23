import { useState } from "react";
import { SignUp } from "./components/SignUp";
import { ProfileCompletion } from "./components/ProfileCompletion";
import { JobListings } from "./components/JobListings";
import { JobDetail } from "./components/JobDetail";
import { ApplyConfirmation } from "./components/ApplyConfirmation";

type Screen = "signup" | "profile" | "listings" | "detail" | "confirmation";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("signup");
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("home");

  const handleJobClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setCurrentScreen("detail");
  };

  const handleApply = () => {
    setCurrentScreen("confirmation");
  };

  const handleViewSimilarJobs = () => {
    setCurrentScreen("listings");
    setActiveTab("home");
  };

  const handleBackToListings = () => {
    setCurrentScreen("listings");
  };

  return (
    <div className="min-h-screen bg-white">
      {currentScreen === "signup" && (
        <SignUp onContinue={() => setCurrentScreen("profile")} />
      )}
      {currentScreen === "profile" && (
        <ProfileCompletion onContinue={() => setCurrentScreen("listings")} />
      )}
      {currentScreen === "listings" && (
        <JobListings
          onJobClick={handleJobClick}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      )}
      {currentScreen === "detail" && (
        <JobDetail
          jobId={selectedJobId}
          onBack={handleBackToListings}
          onApply={handleApply}
        />
      )}
      {currentScreen === "confirmation" && (
        <ApplyConfirmation onViewSimilarJobs={handleViewSimilarJobs} />
      )}
    </div>
  );
}
