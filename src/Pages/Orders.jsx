import { Header } from "../Component/Header";

export const Orders = () =>{
    return(
<>

<Header/>


    {/* <!-- Page Content --> */}
    <div className="max-w-4xl mx-auto mt-10 text-gray-800">

        <h1 className="text-2xl font-semibold mb-6 text-white">Your Orders</h1>

        {/* <!-- Order Card --> */}
        <div className="bg-white border rounded-md shadow-sm mb-8">

            {/* <!-- Order Header --> */}
            <div className="border-b p-4 grid grid-cols-3 text-sm">
                <div>
                    <p className="font-semibold">Order Placed:</p>
                    <p>August 12</p>
                </div>
                <div>
                    <p className="font-semibold">Total:</p>
                    <p>$35.06</p>
                </div>
                <div className="text-right">
                    <p className="font-semibold">Order ID:</p>
                    <p className="text-gray-600 text-xs break-all">
                        27cba69d-4c3d-4098-b42d-ac7fa62b7664
                    </p>
                </div>
            </div>

            {/* <!-- Product Item --> */}
            <div className="p-6 flex justify-between items-start border-b">
                <div className="flex space-x-5">
                    <img src="https://via.placeholder.com/100"
                         className="w-24 h-24 object-cover rounded"/>

                    <div>
                        <h2 className="font-semibold">
                            Black and Gray Athletic Cotton Socks - 6 Pairs
                        </h2>
                        <p className="text-sm text-gray-600">
                            Arriving on: August 15
                        </p>
                        <p className="text-sm text-gray-600 mb-3">
                            Quantity: 1
                        </p>

                        <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700">
                            Add to Cart
                        </button>
                    </div>
                </div>

                <button className="border px-5 py-2 rounded-md text-sm hover:bg-gray-50 text-white">
                    Track package
                </button>
            </div>

            {/* <!-- Second Product --> */}
            <div className="p-6 flex justify-between items-start">
                <div className="flex space-x-5">
                    <img src="https://via.placeholder.com/100"
                         className="w-24 h-24 object-cover rounded"/>

                    <div>
                        <h2 className="font-semibold">
                            Adults Plain Cotton T-Shirt - 2 Pack
                        </h2>
                        <p className="text-sm text-gray-600">
                            Arriving on: August 19
                        </p>
                        <p className="text-sm text-gray-600 mb-3">
                            Quantity: 2
                        </p>

                        <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700">
                            Add to Cart
                        </button>
                    </div>
                </div>

                <button className="border px-5 py-2 rounded-md text-sm hover:bg-gray-50 text-white">
                    Track package
                </button>
            </div>

        </div>

    </div>

</>
    );
}

   