import React from 'react';
import { cryoData } from '../data/cryoData';
import CategoryData from './CategoryData';
const CryoNotification = () => {
  return (
    <div className="pl-[38px] max-w-[600px] w-full flex items-center pt-[50px] justify-between">
      {cryoData.map(item => (
        <div key={item.id} className="flex items-center gap-[2px]">
          <img src={item.icon}></img>
          <p className="text-[23px] text-[#000000]">{item.title}</p>
        </div>
      ))}

    </div>
  );
};

export default CryoNotification;
