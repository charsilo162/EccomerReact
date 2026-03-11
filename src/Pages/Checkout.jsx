import { Header } from "../Component/Header"

export const Checkout = () => {

    return (
       
      <div className="max-w-6xl mx-auto py-10 px-4 text-gray-800">
        <Header/>
            {/* Header --> */}
            <div className="flex items-center justify-between mb-10">
                <h1 className="text-2xl font-semibold">
                    Checkout <span className="text-green-600">(3 items)</span>
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* LEFT SIDE --> */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Order Card 1 --> */}
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <h2 className="text-green-600 font-semibold mb-4">
                            Delivery date: Tuesday, June 21
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">

                            {/* Product Info --> */}
                            <div className="flex gap-4 md:col-span-2">
                                <img src="https://via.placeholder.com/100"
                                    className="w-24 h-24 object-cover rounded"/>

                                <div>
                                    <h3 className="font-medium">
                                        Black and Gray Athletic Cotton Socks - 6 Pairs
                                    </h3>
                                    <p className="text-gray-700 mt-1">$10.90</p>

                                    <div className="text-sm text-gray-500 mt-2">
                                        Quantity: 2
                                        <button className="text-green-600 ml-2 hover:underline">Update</button>
                                        <button className="text-red-500 ml-2 hover:underline">Delete</button>
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Options --> */}
                            <div>
                                <p className="font-medium mb-2">Choose a delivery option:</p>

                                <div className="space-y-3 text-sm">
                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery1" checked
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Tuesday, June 21 <br/>
                                            <span className="text-gray-500">FREE Shipping</span>
                                        </span>
                                    </label>

                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery1"
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Wednesday, June 15 <br/>
                                            <span className="text-gray-500">$4.99 - Shipping</span>
                                        </span>
                                    </label>

                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery1"
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Monday, June 13 <br/>
                                            <span className="text-gray-500">$9.99 - Shipping</span>
                                        </span>
                                    </label>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Order Card 2 --> */}
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <h2 className="text-green-600 font-semibold mb-4">
                            Delivery date: Wednesday, June 15
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">

                            <div className="flex gap-4 md:col-span-2">
                                <img src="https://via.placeholder.com/100"
                                    className="w-24 h-24 object-cover rounded"/>

                                <div>
                                    <h3 className="font-medium">
                                        Intermediate Size Basketball
                                    </h3>
                                    <p className="text-gray-700 mt-1">$20.95</p>

                                    <div className="text-sm text-gray-500 mt-2">
                                        Quantity: 1
                                        <button className="text-green-600 ml-2 hover:underline">Update</button>
                                        <button className="text-red-500 ml-2 hover:underline">Delete</button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="font-medium mb-2">Choose a delivery option:</p>

                                <div className="space-y-3 text-sm">
                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery2"
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Tuesday, June 21 
                                            <span className="text-gray-500">FREE Shipping</span>
                                        </span>
                                    </label>

                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery2" checked
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Wednesday, June 15 
                                            <span className="text-gray-500">$4.99 - Shipping</span>
                                        </span>
                                    </label>

                                    <label className="flex items-start gap-2">
                                        <input type="radio" name="delivery2"
                                            className="mt-1 text-green-600 focus:ring-green-500"/>
                                        <span>
                                            Monday, June 13 
                                            <span className="text-gray-500">$9.99 - Shipping</span>
                                        </span>
                                    </label>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* RIGHT SIDE: PAYMENT SUMMARY --> */}
                <div className="bg-white rounded-lg shadow-sm border p-6 h-fit">

                    <h2 className="text-lg font-semibold mb-4">Payment Summary</h2>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span>Items (3):</span>
                            <span>$42.75</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Shipping & handling:</span>
                            <span>$4.99</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Total before tax:</span>
                            <span>$47.74</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Estimated tax (10%):</span>
                            <span>$4.77</span>
                        </div>
                    </div>

                    <div className="border-t my-4"></div>

                    <div className="flex justify-between font-semibold text-lg">
                        <span>Order total:</span>
                        <span className="text-green-600">$52.51</span>
                    </div>

                    <button
                        className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-md transition">
                        Place your order
                    </button>

                </div>

            </div>

    </div>  

    )
}


