import React from 'react';
import Latestproducts from '../Latestprosucts/Latestproducts';
const latestproductpromiss = fetch('http://localhost:3000/latest-products')
.then(res=>res.json())

const Home = () => {
    return (
        <div>
            home
            <Latestproducts latestproductpromiss={latestproductpromiss} ></Latestproducts>
        </div>
    );
};

export default Home;