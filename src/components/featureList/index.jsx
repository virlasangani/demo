import Heading from "../heading"

const featureDetails = [
    {
        icon: "home.svg",
        heading: "Home Loan",
        subHeading: "Make Your Dream Home a Reality",
        text: "Get easy and fast home loans with minimu documentation and competitive interest rates.",
        background: "#FDF3E2"
    },
    {
        icon: "money.svg",
        heading: "Plot Loan",
        subHeading: "Turn That Plot into a Home",
        text: "Easy financing for residential land purchases in approved locations.",
        background: "#FCEDF4"
    },
    {
        icon: "key.svg",
        heading: "Rent Agreement",
        subHeading: "Hassle-Free Online Rent Agreements",
        text: "Create, verify, and register your rent agreement online quick, legal, and secure.",
        background: "#D5E7E8"
    }
]

export default function FeatureList() {
    return (
        <div className="bg-white p-3 py-20">
            <div className="w-[80%] mx-auto">
                <Heading
                    heading="All Your Needs. One Trusted Platform."
                    subHeading="Reliable support for all your property, loan, and agreement needs."
                />
                <div className="my-10">
                    <div className="flex gap-6">
                        {featureDetails.map((feature) => {
                            return (
                                <div key={feature.heading} className="transition-transform duration-1000 hover:-translate-y-2 rounded-xl p-4 flex-1" style={{ background: feature.background }}>
                                    <div className="flex gap-4 items-center mb-2">
                                        <img src={`./assets/feature/${feature.icon}`} alt={feature.heading} />
                                        <div>
                                            <h2 className="text-xl font-semibold text-black">{feature.heading}</h2>
                                            <h3 className="text-gray-600 font-extralight text-sm mb-2">{feature.subHeading}</h3>
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-sm">{feature.text}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}