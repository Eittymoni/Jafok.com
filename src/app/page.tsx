import MobileHome from "@/components/mobile/homePage/MobileHome";
import MainHomeLayoutDS from "@/layout/MainHomeLayoutDS";


export default function Home() {
  return (
    <div>
      <div className="hidden md:block">
        <MainHomeLayoutDS />
      </div>
      <div className="block md:hidden overflow-x-hidden">
        <MobileHome />
      </div>
    </div>

  );
}
