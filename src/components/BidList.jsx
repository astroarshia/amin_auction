import React from 'react'
import { formatCurrency } from '../utils/format'

export default function BidList({ bids=[] }){
  return (
    <div className="bg-white/6 p-4 rounded-lg">
      <h3 className="text-white font-semibold mb-3">آخرین پیشنهادها</h3>
      <ul className="space-y-2">
        {bids.length === 0 && <li className="text-white/70">هنوز پیشنهادی ثبت نشده</li>}
        {bids.map(b => (
          <li key={b.id} className="flex justify-between items-center bg-white/5 p-3 rounded-md">
            <div className="text-white/90 font-medium">{b.bidder_name}</div>
            <div className="text-white/80">{formatCurrency(b.amount)}</div>
            <div className="text-white/60 text-sm">{new Date(b.created_at).toLocaleString('fa-IR')}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
 