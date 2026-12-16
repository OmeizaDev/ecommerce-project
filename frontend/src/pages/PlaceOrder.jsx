import { useContext, useState } from "react"
import { assets } from "../assets/assets"
import CartTotal from "../components/CartTotal"
import Title from "../components/Title"
import { ShopContext } from "../context/ShopContext"

const PlaceOrder = () => {

  const [method, setMethod] = useState('cod');
  const { navigate } = useContext(ShopContext);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      <div className="flex flex-col gap-4 w-full sm:max-w-120">
        <div className="text-xl sm:text-2xl my-3">
          <Title Text1={'DELIVERY'} Text2={'INFORMATION'} />
        </div>
        <div className="flex gap-3">
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='First Name' type="text" />
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Last Name' type="text" />
        </div>
        <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Email Address' type="email" />
        <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Street' type="email" />
        <div className="flex gap-3">
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='City' type="text" />
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='State' type="text" />
        </div>
        <div className="flex gap-3">
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Zip Code' type="number" />
          <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Country' type="text" />
        </div>
        <input className='border text-sm border-gray-300 rounded-lg py-2 px-3.5 w-full focus:outline-none focus:border-primary' placeholder='Phone Number' type="number" />
      </div>

      {/* ----------------------- Right Side ------------------------ */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title Text1={'PAYMENT'} Text2={'METHOD'} />
          {/* ----------------------- Payment Method Selection ------------------------ */}
          <div className="flex gap-3 flex-col lg:flex-row">
            <div onClick={() => setMethod('stripe')} className="flex items-center gap-0.5 border border-gray-300 rounded-lg cursor-pointer py-2 px-3">
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'stripe' ? 'bg-green-500' : ''}`}> </p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={() => setMethod('razorpay')} className="flex items-center gap-0.5 border border-gray-300 rounded-lg cursor-pointer py-2 px-3">
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'razorpay' ? 'bg-green-500' : ''}`}> </p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div>
            <div onClick={() => setMethod('cod')} className="flex items-center gap-0.5 border border-gray-300 rounded-lg cursor-pointer py-2 px-3">
              <p className={`min-w-3.5 h-3.5 border border-gray-400 rounded-full ${method === 'cod' ? 'bg-green-500' : ''}`}> </p>
              <p className="text-gary-500 text-sm font-medium mx-4">CASH ON DELIVERY</p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button onClick={() => navigate('/orders')} className="bg-primary text-white px-16 py-3 text-sm rounded-lg w-full hover:scale-110 transition-all cursor-pointer">PLACE ORDER</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlaceOrder