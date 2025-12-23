import { Chrome, Linkedin, Mail } from "lucide-react";

interface SignUpProps {
  onContinue: () => void;
}

export function SignUp({ onContinue }: SignUpProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col max-w-[390px] mx-auto">
      {/* Header */}
      <div className="px-6 pt-16 pb-8">
        <h1 className="text-[32px] font-semibold text-primary mb-2">Zobsai</h1>
        <p className="text-[#64748b]">Find jobs that match your skills</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 flex flex-col justify-center pb-20">
        <div className="space-y-4">
          {/* Google Button */}
          <button
            onClick={onContinue}
            className="w-full h-[52px] bg-white border-2 border-[#e2e8f0] rounded-xl flex items-center justify-center gap-3 hover:border-primary/30 transition-colors"
          >
            <Chrome className="w-5 h-5" />
            <span className="text-[#1e293b]">Continue with Google</span>
          </button>

          {/* LinkedIn Button */}
          <button
            onClick={onContinue}
            className="w-full h-[52px] bg-white border-2 border-[#e2e8f0] rounded-xl flex items-center justify-center gap-3 hover:border-primary/30 transition-colors"
          >
            <Linkedin className="w-5 h-5 text-[#0077b5]" />
            <span className="text-[#1e293b]">Continue with LinkedIn</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 py-4">
            <div className="flex-1 h-[1px] bg-[#e2e8f0]"></div>
            <span className="text-[#94a3b8] text-sm">or</span>
            <div className="flex-1 h-[1px] bg-[#e2e8f0]"></div>
          </div>

          {/* Email Button */}
          <button
            onClick={onContinue}
            className="w-full h-[52px] bg-primary text-white rounded-xl flex items-center justify-center gap-3 hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Mail className="w-5 h-5" />
            <span>Continue with Email</span>
          </button>
        </div>

        {/* Terms */}
        <p className="text-xs text-[#94a3b8] text-center mt-8 leading-relaxed">
          By continuing, you agree to our{" "}
          <span className="text-primary underline">Terms of Service</span> and{" "}
          <span className="text-primary underline">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
