import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import { Icon } from "@iconify/react";
import { useLocation } from "react-router";


const SearchBar = () => {
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const location = useLocation();
    const [visible, setVisible] = useState(false);

    useEffect(()=>{
        if(location.pathname.includes('collection')) {
            setVisible(true);
        }
        else {
            setVisible(false);
        }

    }, [location])

    return showSearch && visible ? (
        <div className="text-center">
            <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
                <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="search" className="flex-1 outline-none bg-inherit text-sm" />
                <Icon icon='akar-icons:search' />
            </div>
            <Icon icon='carbon:close' className="w-6 h-6 inline cursor-pointer" onClick={()=>setShowSearch(false)}  />

        </div>
    ) : null
}

export default SearchBar