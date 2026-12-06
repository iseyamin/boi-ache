import React from 'react';
import Banner from '../../components/Banner/Banner';
import Books from '../Books/Books';
import { useLoaderData } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    const booksData= useLoaderData();
    // console.log(booksData)
    return (
        <div>
            <Helmet>
                <title>Boi-ache | Home</title>
            </Helmet>
           <Banner></Banner>
           <Books booksData={booksData}></Books>
        </div>
    );
};

export default Home;