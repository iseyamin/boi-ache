import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({booksData}) => {
    const[allBooks, setAllBooks]=useState([]);

    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>setAllBooks(data))
    // },[])
    // console.log(allBooks)

    // const bookPromise= fetch('booksData.json').then(res=>res.json())

    return (
        <div>
            <h3 className='text-center'>All Books</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-self-center gap-10 
             '>
                <Suspense fallback='Books are loading'>
               {
                booksData.map(book=><Book key={book.bookId} book={book}></Book>)
               }
            </Suspense>
            </div>
        </div>
    );
};

export default Books;