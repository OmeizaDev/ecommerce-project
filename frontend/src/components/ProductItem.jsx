import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router'

const ProductItem = ({ id, name, image, price }) => {

  const { currency } = useContext(ShopContext)

  return (
    <Link className='text-gray-700 cursor-pointer' to={`/Product/${id}`}>
      <div className='overflow-hidden'>
        <img className='hover:scale-110 rounded-t-2xl transition ease-in-out' src={image[0]} alt="" />
      </div>
      <div className='flex flex-col gap-2'>
        <p className='pt-3 pb-1 test-sm'>{name}</p>
        <p className='text-xl font-bold'>{currency}{price}</p>
      </div>

    </Link>
  )
}

export default ProductItem