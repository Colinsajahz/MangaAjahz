
import Sidebar from "@/components/layout/Sidebar";
import RightSidebar from "@/components/layout/RightSidebar";
import MangaSearch from "@/components/dashboard/MangaSearch";
import ContinueReading from "@/components/dashboard/ContinueReading";
import FeaturedManga from "@/components/dashboard/FeaturedManga";
import PopularGenres from "@/components/dashboard/PopularGenres";

import WeeklyRankings from "@/components/dashboard/WeeklyRankings";

import {
  Search,
  SlidersHorizontal,
  ChevronRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#17171D] text-white">

  <div className="flex min-h-screen">

    {/* <Sidebar /> */}

    <main className="ml-[80px] min-w-0 flex-1 p-6 lg:p-8">

  <MangaSearch />

  <FeaturedManga />

  <ContinueReading />

  <PopularGenres />

  <WeeklyRankings />

</main>

    <RightSidebar />

  </div>

</div>
  );
}