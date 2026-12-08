
import Sidebar from "@/components/layout/Sidebar";
import RightSidebar from "@/components/layout/RightSidebar";
import DiscoverContent from "@/components/dashboard/DiscoverContent";

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-[#17171D] text-white">
      <div className="flex min-h-screen">
        {/* <Sidebar /> */}

        <main className="ml-[80px] min-w-0 flex-1 p-6 lg:p-8">
          <DiscoverContent />
        </main>

        <RightSidebar />
      </div>
    </div>
  );
}
