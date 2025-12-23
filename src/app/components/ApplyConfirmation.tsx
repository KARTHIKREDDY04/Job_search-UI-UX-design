import { CheckCircle2, Mail, Clock, Search } from "lucide-react";

interface ApplyConfirmationProps {
  onViewSimilarJobs: () => void;
}

export function ApplyConfirmation({ onViewSimilarJobs }: ApplyConfirmationProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[390px] mx-auto">
      {/* Success Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12 text-secondary" />
        </div>

        {/* Main Message */}
        <h2 className="text-[28px] font-semibold text-primary mb-3 text-center">
          Application Submitted!
        </h2>
        <p className="text-[#64748b] text-center mb-10 leading-relaxed max-w-[280px]">
          Your application has been successfully sent to the employer. Good luck!
        </p>

        {/* What Happens Next */}
        <div className="w-full bg-[#fafbfc] rounded-2xl p-6 mb-8">
          <h3 className="text-[18px] font-semibold text-[#1e293b] mb-4">What happens next?</h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-[#1e293b] mb-1">Recruiter Review</p>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  The employer will review your application
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-[#1e293b] mb-1">Email Update</p>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  You'll receive an email within 3-5 business days
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Search className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="font-medium text-[#1e293b] mb-1">Keep Applying</p>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  Continue exploring more opportunities
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onViewSimilarJobs}
          className="w-full h-[52px] bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm font-semibold"
        >
          View Similar Jobs
        </button>

        {/* Secondary Action */}
        <button className="mt-4 text-primary hover:underline">
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
