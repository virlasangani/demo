import BackgroundSlider from "@/components/backgroundSlider";
import Header from "@/components/header";

export default function Home() {
  return (
    <div className="relative">
      <BackgroundSlider/>
      <div className="mx-6">
          <Header/>
      </div>
    </div>
  );
}
