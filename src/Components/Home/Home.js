import React,{Fragment} from 'react'
import Header from '../Layout/Header/Header.js';
import HomeMainBody from './HomeContent/HomeMainBody.js';
import NewArrivals from './HomeContent/NewArrivals.js';
import PromoBanner from './HomeContent/PromoBanner.js';
import ShopByCategory from './HomeContent/ShopByCategory.js';
import Items from './HomeContent/Items.js';
import WhyUs from './HomeContent/WhyUs.js';
import Newsletter from './HomeContent/Newsletter.js';
const Home = () => {
  return (
    <Fragment>
        <Header/>
        <HomeMainBody/>
        <NewArrivals/>
        <PromoBanner/>
        <ShopByCategory/>
        <Items/>
        <WhyUs/>
        <Newsletter/>
    </Fragment>
  )
}

export default Home
