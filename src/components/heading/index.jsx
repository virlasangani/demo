export default function Heading({ heading='', subHeading='' }) {
    return (
        <div className="flex gap-4 justify-between items-center">
            <div>
                <div className="bg-gray-400 h-1 w-10 mb-2">
                    <div className="w-1/2 h-1 bg-gray-900" />
                </div>
                <h2 className="text-2xl text-black font-semibold">{heading}</h2>
                <h3 className="text-gray-600 font-extralight text-sm">{subHeading}</h3>
            </div>
            <button>View More</button>
        </div>
    )
}