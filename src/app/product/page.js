"use client"
import React, {useEffect, useState} from 'react'
import ProductCard from '../components/common/ProductCard'
import axios from 'axios'

export default function Product() {

  let [products, setProducts] = useState([])

  let getProducts=()=>{
    axios.get('https://dummyjson.com/products')
    .then((res)=>{
      setProducts(res.data.products)
    })
  }

  useEffect(()=>{
    getProducts()
  },[])
  return (
    <div>
        <h1 className="text-3xl py-10 text-center">Product</h1>

        <div className='max-w-330 mx-auto m-10'>
          <div className='grid grid-cols-4 gap-4'>
            {
              products.map((obj,index)=><ProductCard key={index} data={obj}/>)
            }
          </div>
        </div>
    </div>
  )
}
