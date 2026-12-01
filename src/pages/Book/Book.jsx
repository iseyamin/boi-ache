import React, { use } from 'react';
import { FaStarHalfAlt } from "react-icons/fa";

const Book = ({book}) => {
    // const books= use(bookPromise);
    // console.log(books)
    const{bookId, bookName, author, image, review, category, rating}=book;
    
    return (
        <div className="card bg-base-100 w-96 shadow-sm border p-3">
  <figure className='bg-gray-200 w-2/3 mx-auto rounded-2xl '>
    <img className='h-[166px] p-2'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>by: {author}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating}<FaStarHalfAlt /></div>
    </div>
  </div>
</div>
    );
};

export default Book;