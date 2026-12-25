import React from 'react';
import MainTitle from '../../UI/MainTitle';
import Reveal from '../../UI/Reveal';
import Button from '../../UI/Button';
import ProductItem from './ProductItem';
import { DUMMY_PRODUCTS } from '../../../data/products';

const Items =()=>{

const products = DUMMY_PRODUCTS.filter((product)=> product.category !== 'mystery').map((product, index)=>
    <ProductItem key={product.id} id={product.id} product={product} delay={(index % 6) * 60}/>
    )

return(
    <section>
        <Reveal>
          <MainTitle name='Discover our products'/>
        </Reveal>
        <div className='container-fluid'>
            <div className='row'>
                {products}
            </div>
        </div>
        <div className='text-center my-4'>
            <Button name='Browse full store' to='/store'/>
        </div>
    </section>
);


};

export default Items;
