'use client'

import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import CityDropdown from "./city";
import { useState } from "react";

export default function Header(){
    const [isOpen, setIsOpen] = useState(false)
    const [openMenu, setOpenMenu] = useState('')
    return(
        <>
        <div className="absolute left-1/2 transform -translate-x-1/2  top-10 bg-white/30 rounded-[200px] bg-clip-padding backdrop-filter  backdrop-blur-[7px] w-[80%] h-[80px] px-8">
            <div className="flex justify-between h-full items-center ">
                <div className="flex items-center px-5">
                    <Image
                        src='/logo.svg'
                        width='100'
                        height='55'
                    ></Image>
                </div>
                
                <div className="flex items-center justify-between gap-8 text-sm text-gray-300">
                    <div onClick={() => {
                        setIsOpen(true)
                        setOpenMenu('city')
                    }} className="relative flex items-center justify-between">
                        <Image src='/location.svg' className="text-gray-300" width={20} height={20}/>
                        <p className="pl-1 text-gray-300">City</p>
                        <FaChevronDown className="text-gray-300 ml-4 pt-[3px]"/>
                        <CityDropdown menu={openMenu} isOpen={isOpen}/>
                    </div>

                    <div className="border border-1 border-white h-[40px]"></div>

                    {['Rent', 'Buy', 'Projects', 'Channel Partner', 'Refer & Earn', 'Help'].map(item => {
                        return <p className="text-gray-300">{item}</p>
                    })}

                    <Image src='/more.svg' height={20} width={20}/>
                </div>

                <div className="flex items-center justify-start gap-2">
                        <button className="animated-button px-4 py-2" >
                            <span className="flex items-center justify-between gap-3 relative z-11">
                            <Image src='/home.svg' width={20} height={20}/>
                            <p className="text-nowrap">Post Property</p>
                            </span>
                        </button>
                        <Image src='/profile_pic.png' height={50} width={50} className="rounded-[50%]"/>
                        <FaCaretDown className="text-gray-300 text-[20px]"/>
                    </div>
            </div>
        </div>
        </>
    )
}