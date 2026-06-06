
import Image from "next/image";
import BannerSection from "./components/home-components/BannerSection";
import LatestProduct from "./components/home-components/LatestProduct";

export const metadata = {

}
export default function Home() {

  metadata.title = "Home Page"
  metadata.description = "Home description"

  return (

    
    <>
    
    <BannerSection />
    <LatestProduct />
  
    </>
  );
}