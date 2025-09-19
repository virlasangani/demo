import { FiArrowUpRight } from "react-icons/fi";
import Heading from "../heading";

const exploreDetails = [
    {
        name: 'Vaishali Nagar',
        properties: 300,
        image: 'vaishali_nagar.jpeg'
    },
    {
        name: 'Mansarovar',
        properties: 300,
        image: 'mansarovar.jpeg'
    },
    {
        name: 'Jagatpura',
        properties: 300,
        image: 'jagatpura.jpeg'
    },
    {
        name: 'Malviya Nagar',
        properties: 300,
        image: 'malviya_nagar.jpeg'
    },
    {
        name: 'Tonk Road',
        properties: 300,
        image: 'tonk_road.jpeg'
    }
]

export default function ExploreList() {
  return (
    <div className="bg-[#F2F2F2] p-3 py-20">
      <div className="w-[80%] mx-auto">
        <Heading
          heading="Explore Top Real Estate Opportunities Across India"
          subHeading="Smart property choices in India's leading cities."
        />
        <div className="my-10">
          <div className="flex gap-6">
            {exploreDetails.slice(0,3).map(exploreDetail => <ExploreCard key={exploreDetail.name} {...exploreDetail} />)}
          </div>
          <div className="flex mt-6 gap-6">
            {exploreDetails.slice(3).map(exploreDetail => <ExploreCard key={exploreDetail.name} {...exploreDetail} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExploreCard({ name, properties, image }) {
    return (
      <div className="relative flex-1 rounded-xl overflow-hidden shadow-md group hover:cursor-pointer">
        <img
          src={`./assets/city/${image}`}
          alt={name}
          className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm">{properties} Properties</p>
        </div>
        <button className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow">
          <FiArrowUpRight className="w-4 h-4 text-blue-600" />
        </button>
      </div>
    );
  }
