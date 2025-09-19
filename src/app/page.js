import BackgroundSlider from "@/components/backgroundSlider";
import ExploreList from "@/components/exploreList";
import FeatureList from "@/components/featureList";
import FilterDetails from "@/components/filterDetails";
import Header from "@/components/header";
import Heading from "@/components/heading";

export default function Home() {
  return (
    <div className="relative">
      <BackgroundSlider/>
      <div className="mx-6">
          <Header/>
          <FilterDetails />
      </div>
      <FeatureList />
      <ExploreList />
    </div>
  );
}
