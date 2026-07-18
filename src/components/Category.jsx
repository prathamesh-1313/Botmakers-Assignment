import React from "react";
import { FaRobot } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
export const Category = () => {
  return (
    <div className="w-full mt-5">
      <div className="flex flex-col items-center">
        <h1 className="text-center text-sm text-red-500  uppercase">
          competition programs
        </h1>
        <h1 className="text-center text-2xl text-red-500 my-3 uppercase   font-semibold ">
          <span className="text-2xl uppercase text-white font-semibold">
            battle
          </span>{" "}
          categories
        </h1>
        <div className="h-[3px] w-[70px] border  border-red-500 text-center bg-red-500"></div>
      </div>

      <div className="grid grid-cols-2 w-full p-5 gap-3">
        <div className="  ">
          <div className="w-full bg-linear-to-r from-red-500/30 to-gray-900  p-3 flex gap-2 items-center">
            <div className="h-[40px] w-[40px] border-1 p-2 border-red-400 text-red-400 text-center ">
              <span className="text-center text-lg">
                {" "}
                <FaRobot />
              </span>
            </div>
            <div>
              <p className="text-xs  text-red-500">MAIN CATEGORY</p>
              <h1 className="text-sm font-semibold text-gray-300">
                ROBOT BATTLE
              </h1>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div className="bg-gray-900 p-2">
              <p className="text-[10px] text-gray-500 capitalize">Team Size</p>
              <p className="text-xs text-gray-200 ">Team Size</p>
            </div>
            <div className="bg-gray-900 p-2">
              <p className="text-[10px] text-gray-500 capitalize">
                ROBOT WEIGHT
              </p>
              <p className="text-xs text-gray-200 ">Upto 110 Kg</p>
            </div>
          </div>
          <div className="bg-gray-900 p-2 mt-2">
            <p className="text-[10px] text-gray-500 capitalize">
              ROBOT DIMENSIONS
            </p>
            <p className="text-xs text-gray-200 ">150 x 150 x 200 cm</p>
          </div>

          <p className="text-gray-300 text-[10px] pr-[150px] capitalize mt-3">
            Teams design powerful combat robots equped with qeapons,armors and
            control system to compact in high intensity arena battles
          </p>
          <div className="mt-3 flex items-center gap-2 p-1 w-[100px] border border-red-500/20">
            <p className="text-sm text-red-500">
              <FaBookOpen />
            </p>
            <p className="tracking-normal text-[10px] text-red-500">RULEBOOK</p>
          </div>
        </div>
      </div>
    </div>
  );
};
