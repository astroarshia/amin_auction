import React from 'react'


export default function ProductImage({ src }){
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-64 h-64 md:w-80 md:h-80 rounded-xl overflow-hidden shadow-lg bg-white/5 flex items-center justify-center">
        <img src={src} alt="product" className="max-h-full max-w-full object-contain" />
      </div>
    </div>
  )
}
  