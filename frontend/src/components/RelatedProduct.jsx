
import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Tilte from './Tilte';
import ProductItem from './ProductItem';

function RelatedProduct({ category, subCategory }) {

    const { product } = useContext(ShopContext);

    const [related, setRelated] = useState([]);

    useEffect(() => {

        if (product && product.length > 0) {

            let productsCopy = product.filter((item) =>
                item.category === category &&
                item.subCategory === subCategory
            );

            // Remove current product if needed
            setRelated(productsCopy.slice(0, 5));

        } else {
            setRelated([]);
        }

    }, [product, category, subCategory]);

    return (
        <div className='my-24'>

            <div className='text-center text-3xl py-2'>
                <Tilte text1={'RELATED'} text2={'PRODUCTS'} />
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

                {related.map((item) => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        name={item.name}
                        image={item.image}
                        price={item.price}
                    />
                ))}

            </div>

        </div>
    );
}

export default RelatedProduct;
