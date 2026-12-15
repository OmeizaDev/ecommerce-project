import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router"
import { ShopContext } from "../context/ShopContext";
import { Icon } from "@iconify/react";


const Product = () => {

  const { productId } = useParams();
  const { products, currency } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');

  const fetchProductData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null;
      }
    })
  }

  useEffect(() => {
    fetchProductData();
  }, [productId])

  return productData ? (
    <div className="border-t border-gray-300 pt-10 transition-opacity ease-in duration-500 opacity-100">

      {/* ==== product data ==== */}

      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">

        {/* ==== product Images ==== */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col sm:max-h-screen overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal">
            {
              productData.image.map((item, index) => (
                <img onClick={() => setImage(item)} src={item} key={index} className="w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer" alt="" />
              ))
            }
          </div>
          <div className="w-full sm:w-full">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* ==== product Info ==== */}
        <div className="flex-1">
          <h1 className="font-semibold text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center text-orange-400 gap-1 mt-2">
            <Icon icon='codicon:star-full'/>
            <Icon icon='codicon:star-full'/>
            <Icon icon='codicon:star-full'/>
            <Icon icon='codicon:star-full'/>
            <Icon icon='codicon:star-empty'/>
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-semibold">{currency}{productData.price}</p>
          <p className="mt-5 text-sm text-gray-900 md:w-4/5">{productData.description}</p>
        </div>

      </div>
    </div>
  ) : <div className="opacity-0"></div>
}

export default Product