import { Link } from "react-router"

export const Header = ({cart}) =>{
    const totalQuantity = cart.reduce((total,item) => total + item.quantity,0)
    // const totalQuantity = 0
    // cart.forEach((item) => totalQuantity + item.quantity);
    // console.log(totalQuantity);
    return(
            <nav className="bg-green-800 px-6 py-3 flex items-center justify-between text-gray-800">
        <div className="text-white font-semibold text-lg">
            <Link to={'/'}>
            
            SuperSimpleDev
            </Link>
        </div>

        {/* <!-- Search --> */}
        <div className="flex-1 mx-8">
            <div className="flex">
                <input type="text"
                       placeholder="Search"
                       className="w-full px-4 py-2 rounded-l-md outline-none"/>
                <button className="bg-green-600 px-4 rounded-r-md text-white">
                    →
                </button>
            </div>
        </div>

        <div className="flex items-center space-x-6 text-white text-sm">
            <Link to={'/orders'} className="hover:underline">Orders</Link>
            <Link to={'/checkout'} className="flex items-center space-x-1">
                <span>Cart</span>
                <span className="bg-white text-green-800 text-xs px-2 py-0.5 rounded-full">{totalQuantity}</span>
            </Link>
        </div>
    </nav>
    )

}