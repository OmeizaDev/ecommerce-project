import { assets } from '../assets/assets.js'
import { NavLink, useLocation, Link } from 'react-router-dom'
import { Icon } from '@iconify/react';
import { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';

const Navbar = () => {

    const { search, setSearch, showSearch, setShowSearch, getCartCount } = useContext(ShopContext);

    const [visible, setVisible] = useState(false);

    const { pathname } = useLocation();

    return (
        <div className="flex items-center justify-between py-5 font-medium">
            <NavLink to={'/'}><img src={assets.logo} className='w-36' alt="" /></NavLink>
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
                <NavLink to={'/'} className='flex flex-col items-center gap-1'>
                    <p>Home</p>
                    <hr className={pathname === '/' ? 'cursor-pointer w-2/4 border-none h-[1.5px] bg-primary' : 'hidden'} />
                </NavLink>
                <NavLink to={'/collection'} className=' cursor-pointer flex flex-col items-center gap-1'>
                    <p>Collection</p>
                    <hr className={pathname === '/collection' ? 'cursor-pointer w-2/4 border-none h-[1.5px] bg-primary' : 'hidden'} />
                </NavLink>
                <NavLink to={'/about'} className='cursor-pointer flex flex-col items-center gap-1'>
                    <p>About</p>
                    <hr className={pathname === '/about' ? 'cursor-pointer w-2/4 border-none h-[1.5px] bg-primary' : 'hidden'} />
                </NavLink>
                <NavLink to={'/contact'} className='cursor-pointer flex flex-col items-center gap-1'>
                    <p>Contact</p>
                    <hr className={pathname === '/contact' ? 'cursor-pointer w-2/4 border-none h-[1.5px] bg-primary' : 'hidden'} />
                </NavLink>
            </ul>

            <div className='flex gap-6 items-center'>
                <Icon icon='gravity-ui:magnifier' onClick={()=>setShowSearch(true)} className='h-5 w-5 cursor-pointer' />

                <div className='group relative'>
                    <Link to={'/login'}><Icon icon='gravity-ui:person' className='h-5 w-5 cursor-pointer' /></Link>
                    <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                        <div className='flex flex-col gap-3 w-36 py-3 px-5 bg-slate-100 text-sm text-gray-500 rounded'>
                            <p className='cursor-pointer hover:text-black '>My Profile</p>
                            <p className='cursor-pointer hover:text-black '>Orders</p>
                            <p className='cursor-pointer text-red-300 hover:text-red-600 '>Logout</p>
                        </div>
                    </div>
                </div>
                <Link to='./cart' className='relative'>
                    <Icon icon='boxicons:basket' className='h-6 w-6 cursor-pointer' />
                    <p className='absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-red-600 text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
                </Link>
                <Icon icon='coolicons:menu-double' onClick={()=>setVisible(true)} className='h-6 w-6 cursor-pointer sm:hidden'/>
            </div>
            
            {/* Side bar menu for small screen or Mobile */}
            <div className={`sm:hidden absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={()=>setVisible(false)} className='cursor-pointer flex items-center gap-2 p-3 text-sm text-gray-950'>
                        <Icon icon='coolicons:arrow-left' className='h-5 w-5 sm:hidden'/>
                        <p>Back</p>
                    </div>
                    <NavLink onClick={()=>setVisible(false)} className={pathname === '/' ? 'bg-primary text-white py-2 pl-6 border border-gray-100 text-sm' : 'py-2 pl-6 border border-gray-100 text-sm'} to={'/'}>Home</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className={pathname === '/collection' ? 'bg-primary text-white py-2 pl-6 border border-gray-100 text-sm' : 'py-2 pl-6 border border-gray-100 text-sm'} to={'/collection'}>Collection</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className={pathname === '/about' ? 'bg-primary text-white py-2 pl-6 border border-gray-100 text-sm' : 'py-2 pl-6 border border-gray-100 text-sm'} to={'/about'}>About</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className={pathname === '/contact' ? 'bg-primary text-white py-2 pl-6 border border-gray-100 text-sm' : 'py-2 pl-6 border border-gray-100 text-sm'} to={'/contact'}>Contact</NavLink>

                </div>
            </div>
        </div>
    )
}

export default Navbar