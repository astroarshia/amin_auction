import React, { useEffect, useState } from 'react'
import { toPersianNumber } from '../utils/format'

export default function Timer({ endAt, onEnd }){
  const [remaining, setRemaining] = useState(getDiff(endAt));

  useEffect(()=>{
    const id = setInterval(()=> setRemaining(getDiff(endAt)), 1000);
    return ()=> clearInterval(id);
  }, [endAt]);

  useEffect(()=>{
    if(remaining.total <= 0){
      onEnd && onEnd();
    }
  }, [remaining.total]);

  if(remaining.total <= 0){
    return <div className="text-center text-white font-bold">مزایده پایان یافته</div>
  }

  return (
    <div className="text-center">
      <div className="text-sm text-white/80">زمان باقی‌مانده</div>
      <div className="text-2xl text-white font-bold mt-1">
        {toPersianNumber(remaining.days)} روز {toPersianNumber(remaining.hours)}:
        {toPersianNumber(remaining.minutes)}:{toPersianNumber(remaining.seconds)}
      </div>
    </div>
  )
}

function getDiff(end){
  const now = new Date();
  const diff = new Date(end) - now;
  if(diff <= 0) return { total: 0, days:0, hours:0, minutes:0, seconds:0 };
  const total = diff;
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
  const seconds = Math.floor((diff % (1000*60)) / 1000);
  return { total, days, hours, minutes, seconds };
}
 