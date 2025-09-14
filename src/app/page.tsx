import DesktopHome from "@/components/desktop/homePage/DesktopHome";
import MobileHome from "@/components/mobile/homePage/MobileHome";


export default function Home() {
  return (
    <div className="">
      <div className="hidden md:block">
    <DesktopHome/>
   </div>
   <div className= "block md:hidden overflow-x-hidden">
    <MobileHome/>
   </div>
    </div>
   
  );
}
