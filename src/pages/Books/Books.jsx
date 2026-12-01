import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = () => {
    const[allBooks, setAllBooks]=useState([]);

    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>setAllBooks(data))
    // },[])
    // console.log(allBooks)

    const bookPromise= fetch('booksData.json').then(res=>res.json())
    return (
        <div>
            <h3 className='text-center'>All Books</h3>
            <Suspense fallback='Books are loading'>
               <Book bookPromise={bookPromise}></Book>
            </Suspense>
        </div>
    );
};

export default Books;