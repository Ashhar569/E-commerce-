"use client"
import React, { useState } from 'react'
import ProductCard from '../common/ProductCard'
export default function ProductList({data}) {
    let [product,setProduct] = useState(data)
  return (
    <div>
        <div className='max-w-330 mx-auto'>
            <div className='grid grid-cols-4 gap-4'>
                  {
                    product.map((obj,index)=><ProductCard key={index} data={obj}/>)
                  }
             </div>
        </div>
    </div>
  )
}
