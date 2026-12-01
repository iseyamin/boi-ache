import React, { useEffect, useState } from 'react';

const Books = () => {
    const[allBooks, setAllBooks]=useState([]);

    useEffect(()=>{
        fetch('booksData.json')
        .then(res=>res.json())
        .then(data=>setAllBooks(data))
    },[])
    console.log(allBooks)
    return (
        <div>
            <h3>hjdfjfjk</h3>
        </div>
    );
};

export default Books;