import React from 'react'

const Product = ({title,brand,price}) => {
    // no need to add object in props

  return (
    <div>
        <h1>product</h1>
        <h2>mobile : {title}</h2>
        <h2>band : .{brand}</h2>
        <h2>price : {price}</h2>
      
    </div>
  )
}

export default Product
