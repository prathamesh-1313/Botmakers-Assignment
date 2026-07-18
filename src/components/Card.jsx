import React from "react";
import { FaTrophy } from "react-icons/fa";
export const Card = ({ data }) => {
  return (
    <div
      className={`bg-[#141518] p-5 border-t-3 ${data.border} border border-gray-700 `}
    >
      <div>
        <div className=" flex flex-col justify-center items-center">
          <p className={`${data.color} text-3xl`}>{data.icon}</p>
          <p className={`text-[8px] ${data.color} my-1`}>{data.place}</p>
        </div>
        <div>
          <p className={`${data.color}  text-2xl font-bold text-center`}>
            {data.prize}
          </p>
          <p className="text-gray-400 text-[8px] mt-1 text-center">
            {data.title}
          </p>
        </div>
      </div>
    </div>
  );
};
