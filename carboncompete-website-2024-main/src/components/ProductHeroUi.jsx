import React from 'react'
import ProductTile from './ProductTile'

const ProductHeroUi = () => {
  return (
    <div className='px-10 py-10 w-full bg-red object-fit bg-red-500 relative'>
          <svg width="" height="400" viewBox="0 0 612 604" fill="none" xmlns="http://www.w3.org/2000/svg" className='border border-white'>
              <path d="M119.304 176.438L489.5 176.438C492.694 176.438 495.88 176.756 498.909 177.767C510.928 181.777 542.24 195.936 541.027 234.353C539.834 272.16 510.942 286.527 499.199 290.816C495.981 291.992 492.575 292.353 489.149 292.353L124.679 292.354C121.109 292.354 117.554 292.757 114.183 293.933C100.07 298.859 61.7106 316.36 62.527 360.854C63.3578 406.131 101.995 421.443 115.048 425.329C117.871 426.169 120.788 426.438 123.732 426.438L494.304 426.438" stroke="#636363" stroke-width="10" stroke-linecap="round" />
              <path d="M118.304 176.438L493.304 176.438C493.304 176.438 541.527 186.853 540.027 234.353C538.527 281.854 493.304 292.353 493.304 292.353L118.305 292.354C118.305 292.354 60.527 306.354 61.527 360.854C62.527 415.354 118.304 426.438 118.304 426.438L493.304 426.438" stroke="white" stroke-dasharray="7 7" />
          </svg>
          <ProductTile pos={"top-1/2 left-1/2"}/>
    </div>
  )
}

export default ProductHeroUi
