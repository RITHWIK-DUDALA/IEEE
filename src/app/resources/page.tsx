import { ResourcesTerminal } from "@/components/ResourcesTerminal";

export const metadata = {
  title: "Resources | IEEE CS",
  description: "Event materials and resource status for IEEE Computer Society events.",
};

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white pt-32 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex-1 flex flex-col items-center max-w-4xl">

        {/* Title Header */}
        <div className="text-center mb-12 max-w-2xl">
          <p className="text-[10px] tracking-[4px] uppercase font-mono text-[#B96CFF] mb-3">IEEE CS</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Resources Hub</h1>
          <p className="text-sm md:text-base text-[#8E9CB0]">
            Live notices and resource updates for IEEE Computer Society events and hackathons.
          </p>
        </div>

        {/* Animated Terminal Window */}
        <div className="w-full">
          <ResourcesTerminal />
        </div>

      </div>
    </div>
  );
}
