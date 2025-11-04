import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import ProductImage from './components/ProductImage'
import Timer from './components/Timer'
import BidForm from './components/BidForm'
import BidList from './components/BidList'
import Toast from './components/Toast'
import { CONFIG } from './config'

export default function App(){
  // auction end time: default = now + DEFAULT_END_IN_HOURS
  const [endAt, setEndAt] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + CONFIG.DEFAULT_END_IN_HOURS);
    return d;
  });

  // mock bids state: initial sample
  const [bids, setBids] = useState([
    { id: 1, bidder_name: 'علی', amount: 2500000, created_at: new Date(Date.now()-3600*1000) },
    { id: 2, bidder_name: 'مریم', amount: 3500000, created_at: new Date(Date.now()-1800*1000) }
  ]);

  const [toast, setToast] = useState(null);

  useEffect(()=>{
    // simulate highest from bids
  }, [bids]);

  function showToast(type, text){
    setToast({ type, text });
    setTimeout(()=> setToast(null), 4000);
  }

  function addBid(bid){
    setBids(prev => [{ ...bid, id: Date.now() }, ...prev].slice(0,50));
    showToast('success','پیشنهاد با موفقیت ثبت شد');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-4xl auction-card rounded-2xl p-6 shadow-xl">
        <Header />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 items-start">
          <div className="flex flex-col items-center">
            <ProductImage src="/src/assets/product.png" />
            <h2 className="text-white/90 text-xl font-semibold mt-4">عینک امین النور — مدل ویژه</h2>
            <p className="text-white/70 mt-2 text-center max-w-md">این عینک امضا شده توسط امین النور است. وضعیت: نو و آکبند. برای اطلاعات بیشتر یا تحویل پس از اتمام مزایده با ما تماس بگیرید.</p>
          </div>

          <div className="bg-white/10 p-5 rounded-lg">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-white/80">قیمت پایه</div>
                  <div className="text-2xl text-white font-bold">—</div>
                </div>
                <div>
                  <div className="text-sm text-white/80">بالاترین پیشنهاد</div>
                  <div className="text-2xl text-white font-bold">
                    {bids.length ? (bids[0] ? `${bids[0].amount.toLocaleString()} تومان` : '—') : '—'}
                  </div>
                </div>
              </div>

              <Timer endAt={endAt} onEnd={() => showToast('info','مزایده پایان یافت')} />

              <BidForm
                minIncrement={CONFIG.MIN_INCREMENT}
                highest={bids.length ? bids[0].amount : 0}
                onAddBid={addBid}
                showToast={showToast}
                mockSms={CONFIG.MOCK_SMS}
              />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <BidList bids={bids.slice(0,5)} />
        </div>
      </div>

      {toast && <Toast type={toast.type} text={toast.text} />}
    </div>
  )
}
 