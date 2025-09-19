import { IoIosArrowDown } from "react-icons/io";
import { FiSearch } from "react-icons/fi";
import { MdMyLocation } from "react-icons/md";

const buttons = [
    {
        name: 'For Buy',
        active: false
    },
    {
        name: 'Rental',
        active: false
    },
    {
        name: 'Projects',
        active: true
    },
    {
        name: 'Plot & Land',
        active: false
    },
    {
        name: 'Commercial',
        active: false
    },
]

export default function FilterDetails () {
    return (
        <div className="absolute left-1/2 transform -translate-x-1/2  top-50 w-[80%] h-[80px] px-8">
            <div className="flex justify-center">
                {buttons.map((button) => {
                    return <button key={button.name} className={`px-4 py-2 rounded-full ${button.active ? 'bg-white text-black' : 'bg-black/30 text-white' } mr-4`}>{button.name}</button>
                })}
            </div>
            <div className="bg-white mt-4 rounded-lg p-8">
                <div className="flex gap-4">
                    <div className="flex flex-1 gap-2 text-black border border-[#F5F5F5] rounded-3xl">
                        <div className="px-5 py-2 flex items-center gap-2">Ahmedabad <IoIosArrowDown /></div>
                        <div className="w-[1px] bg-[#F5F5F5]" />
                        <div className="flex px-5 flex-1 items-center gap-2">
                            <FiSearch />
                            <input className="outline-none px-1 py-2 rounded-r-3xl flex-1" placeholder="Search by Project, Locality, or Builder" />
                            <MdMyLocation />
                        </div>
                    </div>
                    <button className="bg-purple-800 text-white px-10 rounded-3xl">Search</button>
                </div>
                <div className="flex gap-4 mt-4 justify-center">
                    <div className="border border-[#E3E3E3] px-5 py-[5px] rounded-2xl text-sm text-black bg-[#F2F2F2] flex gap-2 items-center">Budget <IoIosArrowDown /></div>
                    <div className="border border-[#E3E3E3] px-5 py-[5px] rounded-2xl text-sm text-black bg-[#F2F2F2] flex gap-2 items-center">Property Type <IoIosArrowDown /></div>
                </div>
            </div>
        </div>
    )
}