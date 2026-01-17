import React, { use } from 'react';
import Product from '../Product/Product';

const Latestproducts = ({latestproductpromiss}) => {

    const products = use(latestproductpromiss)
    console.log(products)
    return (
        <div >
            <h2 className='text-center text-5xl'>Recent <span className='text-primary'>product</span></h2>
           <div className='grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-10'>
             {
                products.map(product=> <Product key={product._id} product={product}></Product>)
            }
           </div>
        </div>
    );
};

export default Latestproducts;