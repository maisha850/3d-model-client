import React from 'react';
import LatestModel from '../Components/LatestModel';
import Banner from '../Components/Banner';
const latestModelPro=fetch('http://localhost:3000/latestModel').then(res=>res.json())
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <h3 className='font-bold text-primary text-center text-5xl mb-10'>Latest Model</h3>
      <LatestModel latestModelPro={latestModelPro}></LatestModel>
        </div>
    );
};

export default Home;