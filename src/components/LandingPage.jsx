import React from 'react';
import { boxData } from '../data/boxData';
import chart from '../assets/landingPageIcons/line.svg';
import CryoNotification from './CryoNotification';
const LandingPage = () => {
  return (
    <div className="w-full bg-[linear-gradient(38.69deg,_rgba(168,200,239,0.84)_11.21%,_rgba(70,102,140,0.84)_70.12%)]  min-h-screen">
      <div className="pl-[27px] pt-[57px] pb-[3px] pr-[42px] ">
        <h1 className="font-bold text-[52px] text-[#FFFFFF]">Welcome!</h1>
        <p className="font-semibold text-[#FFFFFF] text-[23px]">Today’s Summary</p>
      </div>
      <div className=" flex gap-[40px] mt-[30px]">
        <div className="grid grid-cols-2  pl-[20px] gap-[20px] max-w-full w-full">
          {boxData.map(box => (
            <div key={box.id} className={`max-w-[300px] relative min-h-[165px] w-full ${box.color} rounded-[20px]`}>
              <h4 className="font-medium text-[23px] pt-[20px] pl-[19px] text-[#FFFFFF]">{box.title}</h4>

              <div
                class={` max-w-9 h-[46px] w-full absolute left-[43%] bottom-[37px]  bg- border-[6px] border-white  rounded-full`}></div>
            </div>
          ))}
        </div>
        <div className="bg-[linear-gradient(225.66deg,_#D9D9D9_22.31%,_#7677C0_145.96%)] max-w-[370px] mr-[42px] w-full relative">
          <img className="absolute top-[50px]" src={chart}></img>
        </div>
      </div>
      <p className="text-[23px]   pl-[46px] pt-[26px] font-bold text-[#000000]">Expiring Cryo Notification</p>
      <CryoNotification />
    </div>
  );
};

export default LandingPage;
