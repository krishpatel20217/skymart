
import  { useEffect, useState } from 'react'
import { axiosInstance } from "../config/api"
import { useMemo } from 'react';

const Product = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchData,setsearchData] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debouncing
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(searchData);
        }, 700);

        return () => clearTimeout(timeout);

    }, [searchData]);


    // Search filtering
    const searchResult = useMemo(() => {

        return products.filter((val) => {
            return val.title.toLowerCase().includes(
                debouncedSearch.toLowerCase().trim()
            );
        });

    }, [products, debouncedSearch]);





    const getProducts = async () => {
        try {
            const response = await axiosInstance.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.log(error);
            setError("Failed to fetch products");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[70vh]">
                <h1 className="text-xl font-semibold text-gray-600">
                    Loading Products...
                </h1>
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center text-red-500 mt-10">
                {error}
            </div>
        )
    }

    return (
        <div className="p-6">

            {/* Header */}
            <div className='flex gap-10 items-center'>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Our Products
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Explore our latest collection of products.
                    </p>
                </div>

                <div className='border-2 border-gray-300 w-[50%] h-8 rounded'>
                    <input
                        value={searchData}
                        onChange={(e) => setsearchData(e.target.value)}
                        className='w-full h-full p-2'
                        type="text"
                        placeholder='Search Products'
                    />
                </div>
            </div>


            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {searchResult.length > 0 ? (

                    searchResult.map((elem) => (

                        <div
                            key={elem.id}
                            className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-xl transition duration-300"
                        >

                            <div className="h-52 flex items-center justify-center bg-gray-50 rounded-lg p-4">
                                <img
                                    src={elem.image}
                                    alt={elem.title}
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <div className="mt-4">

                                <p className="text-sm text-blue-600 font-medium capitalize">
                                    {elem.category}
                                </p>

                                <h2 className="text-lg font-semibold text-gray-800 mt-2 line-clamp-2 min-h-14">
                                    {elem.title}
                                </h2>

                                <div className="flex justify-between items-center mt-4">

                                    <h3 className="text-xl font-bold text-gray-900">
                                        ${elem.price}
                                    </h3>

                                    <span className="text-sm bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                                        ★ {elem.rating?.rate || 0}
                                    </span>

                                </div>

                                <button className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">
                                    View Product
                                </button>

                            </div>

                        </div>

                    ))

                ) : (
                    <p className="text-gray-500 col-span-full text-center">
                        No products found!
                    </p>
                )}

            </div>

        </div>
    )
}

export default Product
