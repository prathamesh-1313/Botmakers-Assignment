import React from "react";
import { Card } from "./Card";
import { FaTrophy } from "react-icons/fa";
import { FaMedal } from "react-icons/fa";
import { GiRibbonMedal } from "react-icons/gi";
import { LiaCertificateSolid } from "react-icons/lia";
import { FaEarthAfrica } from "react-icons/fa6";

export const Main = () => {
  const cardData = [
    {
      icon: <FaTrophy />,
      place: "1ST PLACE",
      prize: "30,00,000",
      title: "RUSSIAN RUBLES",
      color: "text-amber-400",
      border: "border-t-amber-400",
    },
    {
      icon: <FaMedal />,
      place: "2ND PLACE",
      prize: "20,00,000",
      title: "RUSSIAN RUBLES",
      color: "text-gray-400",
      border: "border-t-gray-400",
    },
    {
      icon: <GiRibbonMedal />,
      place: "3RD PLACE",
      prize: "10,00,000",
      title: "RUSSIAN RUBLES",
      color: "text-orange-500",
      border: "border-t-orange-800",
    },
  ];

  return (
    <div className="container mx-auto">
      <div className="p-8 bg-black">
        <div>
          <p className="text-sm text-red-500 capitalize font-semibold  ">
            2026 SEASON
          </p>
          <p className="text-2xl  text-red-500 capitalize pl-0 p-2">
            <span
              className="capitalize mr-2 text-white border-3 pb-3
             border-b-red-500  border-black"
            >
              PRIZE
            </span>
            POOL
          </p>
          <p className="text-gray-300 text-[10px] capitalize mt-3">
            Complete For Significant prize funds across both championship
            categories Top Teams take home major{" "}
          </p>
          <p className="text-gray-300 text-[10px] capitalize mt-1 ">
            reawrds,with prize amounts mentioned in russian Rubles (RUB)
          </p>
        </div>

        <div className="mt-5 flex border-b-[1px] border-gray-500 relative">
          <p className="px-3 py-2 text-red-500 text-[10px] border-b-3 border-red-500 relative z-10 font-semibold">
            ROBOT BATTLE 110KG
          </p>
          <p className="px-3 py-2 text-[10px] text-gray-400 border border-black font-semibold">
            MINI ROBOT BATTLE 1.5KG
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">
          {cardData.map((data) => {
            return <Card data={data} />;
          })}
        </div>

        <div className="p-6 mt-3 bg-[#141518] border-l-3 border-red-500 flex  relative w-full">
          <div className="flex items-center gap-2 realtive left-0">
            <p className="bg-red-600 rounded-[50%] w-[12px] h-[12px] text-[10px] text-center ">
              i
            </p>
            <p className="uppercase text-xs text-gray-300 font-semibold">
              total prize fund
            </p>
          </div>
          <div className="relative right-[-79%]">
            <p className="text-lg font-bold text-red-500">
              60,00,000 <span className="text-[9px] text-gray-400">RUB</span>
            </p>
          </div>
        </div>

        <div className="flex mt-4 gap-3">
          <div className="p-1 flex gap-2 items-center bg-red-500/10 border border-red-600">
            <p className="text-[8px] text-red-500">
              <FaMedal />
            </p>
            <p className="text-[10px] uppercase text-gray-300 ">
              trophies & medals
            </p>
          </div>
          <div className="p-1 flex gap-2 items-center bg-red-500/10 border border-red-600">
            <p className="text-[8px] text-red-500">
              <FaEarthAfrica />
            </p>
            <p className="text-[10px] uppercase text-gray-300 ">
              global recognition
            </p>
          </div>
          <div className="p-1 flex gap-2 items-center bg-red-500/10 border border-red-600">
            <p className="text-[8px] text-red-500">
              <FaMedal />
            </p>
            <p className="text-[10px] uppercase text-gray-300 ">
              international opportunities
            </p>
          </div>
          <div className="p-1 flex gap-2 items-center bg-red-500/10 border border-red-600">
            <p className="text-[8px] text-red-500">
              <LiaCertificateSolid />
            </p>
            <p className="text-[10px] uppercase text-gray-300 ">certificates</p>
          </div>
        </div>
      </div>
    </div>
  );
};
