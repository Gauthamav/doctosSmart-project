import React from 'react';
import RightIcon from '../assets/sidebarImages/Vector.svg';

const Sidebar = () => {
  return (
    <div className="w-full max-w-[331px] bg-[#DFDCDC] min-h-screen ">
      <div className="pt-[117px] pl-[33px]">
        <div className="text-[#444040] text-[20px]  pb-[28px]">Home</div>
        <div className="text-[#444040] text-[20px] pb-[13px] ">Patient</div>
      </div>
      <hr className="py-[15px]"></hr>

      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Department</p>
        <img src={RightIcon} />
      </div>
      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Reports</p>
        <img src={RightIcon} />
      </div>

      <hr className="py-[15px]"></hr>
      <div className="text-[#444040] pl-[33px] text-[20px] pr-[19px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">ART</p>
        <img src={RightIcon} />
      </div>
      <hr className="py-[15px]"></hr>
      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Scheduler</p>
        <img src={RightIcon} />
      </div>
      <hr className="py-[15px]"></hr>
      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Billing</p>
        <img src={RightIcon} />
      </div>
      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Reports</p>
        <img src={RightIcon} />
      </div>
      <hr className="py-[15px]"></hr>
      <div className="text-[#444040] pl-[33px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Systems</p>
        <img src={RightIcon} />
      </div>
      <hr className="py-[15px]"></hr>

      <div className="text-[#444040] pl-[33px] pt-[50px] pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Task</p>
        <img src={RightIcon} />
      </div>
      <div className="text-[#444040] pl-[33px]  pr-[19px] text-[20px] flex items-center justify-between pb-[28px]">
        <p className="text-[#444040] text-[20px]">Account</p>
        <img src={RightIcon} />
      </div>
      <hr className="py-[15px]"></hr>
    </div>
  );
};

export default Sidebar;
