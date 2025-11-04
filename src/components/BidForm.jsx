import React, { useState } from 'react'
import { formatCurrency, toPersianNumber } from '../utils/format'

export default function BidForm({ minIncrement, highest=0, onAddBid, showToast, mockSms }){
  const [phase, setPhase] = useState('phone'); // phone / otp / bid
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');

  function sendOtp(){
    if(!/^\d{10,14}$/.test(phone)){
      showToast('error','شماره موبایل معتبر وارد کنید (اعداد بدون فاصله)');
      return;
    }
    // mock: generate 4-digit
    const code = Math.floor(1000 + Math.random()*9000).toString();
    setGeneratedOtp(code);
    setPhase('otp');
    if(mockSms){
      // show the code in toast for dev (in real world remove this)
      showToast('info', `کد برای تست: ${code}`);
    } else {
      showToast('info','کد ارسال شد. (در صورت عدم دریافت، بعدا بازبینی شود)');
    }
    // TODO: call real SMS API here (ملی‌پیامک)
  }

  function verifyOtp(){
    if(otp === generatedOtp){
      setPhase('bid');
      showToast('success','احراز هویت موفق');
    } else {
      showToast('error','کد وارد شده صحیح نیست');
    }
  }

  function submitBid(e){
    e.preventDefault();
    const numeric = parseInt(amount.replace(/[^0-9]/g,''),10);
    const highestVal = highest || 0;
    const minAllowed = highestVal + (minIncrement || 0);
    if(!name.trim()) { showToast('error','نام وارد نشده'); return; }
    if(!numeric || numeric < minAllowed){
      showToast('error',`مبلغ باید حداقل ${minAllowed.toLocaleString()} تومان باشد`);
      return;
    }
    const bid = {
      bidder_name: name,
      amount: numeric,
      created_at: new Date()
    };
    onAddBid(bid);
    // reset amount
    setAmount('');
  }

  return (
    <div className="mt-3 text-right">
      {phase === 'phone' && (
        <div className="space-y-2">
          <label className="text-white/80 text-sm">شماره موبایل</label>
          <div className="flex gap-2">
            <input className="flex-1 rounded-md p-2" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="9xxxxxxxxx" />
            <button onClick={sendOtp} className="bg-white text-indigo-700 px-4 rounded-md font-semibold">دریافت کد</button>
          </div>
        </div>
      )}

      {phase === 'otp' && (
        <div className="space-y-2">
          <label className="text-white/80 text-sm">کد ارسالی</label>
          <div className="flex gap-2">
            <input className="flex-1 rounded-md p-2" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="۴ رقمی" />
            <button onClick={verifyOtp} className="bg-white text-indigo-700 px-4 rounded-md font-semibold">ارسال کد</button>
          </div>
          <div className="text-xs text-white/70 mt-1">در محیط توسعه، کد در Toast نمایش داده می‌شود.</div>
        </div>
      )}

      {phase === 'bid' && (
        <form onSubmit={submitBid} className="space-y-3">
          <div>
            <label className="text-white/80 text-sm">نام شما</label>
            <input className="w-full rounded-md p-2 mt-1" value={name} onChange={e=>setName(e.target.value)} placeholder="مثال: علی رضایی" />
          </div>

          <div>
            <label className="text-white/80 text-sm">مبلغ پیشنهادی (تومان)</label>
            <input
              className="w-full rounded-md p-2 mt-1"
              value={amount}
              onChange={e=>{
                // allow only numbers
                const v = e.target.value.replace(/[^0-9]/g,'');
                setAmount(v);
              }}
              placeholder={toPersianNumber((highest + minIncrement).toString())}
            />
            <div className="text-xs text-white/70 mt-1">حداقل افزایش: {toPersianNumber(minIncrement.toString())} تومان</div>
          </div>

          <button className="w-full bg-white text-indigo-700 py-2 rounded-md font-bold">ثبت پیشنهاد</button>
        </form>
      )}
    </div>
  )
}
 