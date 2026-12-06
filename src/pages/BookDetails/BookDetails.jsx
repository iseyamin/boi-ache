import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addkor } from '../../utilities/utility';
import { ToastContainer, toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const BookDetails = () => {
    const {id} = useParams();
    const bookid= parseInt(id)
    //console.log(id)
    const data= useLoaderData();
    const book= data.find(i=>i.bookId===bookid);
    //console.log(book)
    const{bookId, bookName, author, image, review, category, rating, tags, yearOfPublishing, publisher, totalPages}=book;
    
    const wishHandle=()=>{
        addkor(bookid);
       toast("Added to Wishlist!")
    }
    
    return (
        <div className='border m-10'>
          <Helmet>
             <title>Boi-ache | {bookName}</title>
          </Helmet>
            <div className=" bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row">
    <img 
      alt="Tailwind CSS hero component"
      src={image}
      className="max-w-sm rounded-lg shadow-2xl p-20"
    />
    <div className='flex flex-col gap-5'>
      <div className="title">
        <h1 className='font-extrabold text-4xl'>{bookName}</h1>
        <h4>By: {author}</h4>
      </div>
      <div className='border'></div>
      <div>{category}</div>
      <div className='border'></div>
      <div className="about">
        <p><span className='font-bold'>Review: </span>{review}</p>
      </div>
      <div className="tags flex gap-5 font-medium">
        <p>Tags: </p>
        {
            tags.map(t=><p className='text-green-600'>{t}</p>)
        }
      </div>
      <div className='border'></div>
      <div className="tabls flex gap-10">
        <div className='text-gray-500'>
            <p>Number of Pages:</p>
            <p>Publisher:</p>
            <p>Year of Publishing:</p>
            <p>Rating:</p>
        </div>
        <div>
            <p>{totalPages}</p>
            <p>{publisher}</p>
            <p>{yearOfPublishing}</p>
            <p>{rating}</p>
        </div>
      </div>
      <div className="btns flex gap-10">
        <button className="btn btn-soft">Read</button>
        <button className="btn btn-info shadow-none" onClick={wishHandle}>Wishlist</button>
        <ToastContainer />
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default BookDetails;