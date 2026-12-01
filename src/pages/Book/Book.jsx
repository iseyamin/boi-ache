import React, { use } from 'react';

const Book = ({bookPromise}) => {
    const books= use(bookPromise);
    console.log(books)
    return (
        <div>
            <h3>im book</h3>
        </div>
    );
};

export default Book;