import React from 'react'
import ProductCard from './ProductCard'

const ProductList = ({addToCart}) => {
  return (
    <>
      <div className="container mt-3 pt-4">

<div className="row justify-content-center">

  <div className="col-md-3 mb-4 d-flex justify-content-center">
    <ProductCard 
    id = {1}
    img="/OnePlus-13.webp"
    title="OnePlus 13"
    text="OnePlus 13 | Smarter with OnePlus AI | Lifetime Display Warranty (16GB RAM, 512GB Storage Midnight Ocean)"
    addToCart = {addToCart}
    />
  </div>

  <div className="col-md-3 mb-4 d-flex justify-content-center">
    <ProductCard 
    id = {2}
    img="/Galaxy Z Fold7.webp"
    title="Samsung Galaxy Z Fold7"
    text="Samsung Galaxy Z Fold7 5G Smartphone with Galaxy AI (Silver Shadow, 12GB RAM, 256GB Storage), Ultra Sleek Design with 200MP Camera, Powerful Snapdragon 8 Elite, Google Gemini"
    addToCart = {addToCart}
    />
  </div>

  <div className="col-md-3 mb-4 d-flex justify-content-center">
    <ProductCard 
    id = {3}
    img="/S24-Ultra.webp"
    title="Samsung S24 Ultra 5G"
    text="Samsung Galaxy S24 Ultra 5G AI Smartphone with Galaxy AI (Titanium Gray, 12GB, 256GB Storage), Snapdragon 8 Gen 3, 200 MP Camera with ProVisual Engine and 5000mAh Battery"
    addToCart = {addToCart}
    />
  </div>

  <div className="col-md-3 mb-4 d-flex justify-content-center">
    <ProductCard 
    id = {4}
    img="/Iphone-16.webp"
    title="Iphone 16"
    text="iPhone 16 Plus 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Black"
    addToCart = {addToCart}
    />
  </div>

</div>
</div>
    </>
  )
}

export default ProductList
