import React from 'react';
import { FaStarHalfAlt } from "react-icons/fa";


const RWitem = ({book,handleRemove}) => {
    return (
        <div  className="  m-4">
  <div className="hero-content flex-col lg:flex-row">
    <img
      alt="Tailwind CSS hero component"
      src={book.image}
      className="max-w-sm rounded-lg shadow-2xl h-40"
    />
    <div>
      <h1 className="text-5xl font-bold">{book.bookName}</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
     <div className='flex justify-between'>
         <div><button className='btn btn-dash btn-error' onClick={()=>handleRemove(book.bookId)}>Remove</button></div>
      <div className="card-actions justify-end">
        <div className="badge badge-outline">{book.category}</div>
        <div className="badge badge-outline">{book.rating}<FaStarHalfAlt /></div>
      </div>
     </div>
    </div>
  </div>
</div>
    );
};

export default RWitem;