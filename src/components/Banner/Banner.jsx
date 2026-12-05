import React from 'react';
import bookimg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex flex-col-reverse md:flex-row md:justify-between items-center px-28 py-10 gap-10'>
            <div className="text ">
                 <h1 className='font-bold text-2xl text-center md:text-left md:text-5xl mb-5'>Books to freshen up your bookshelf</h1>
                 <button className='btn btn-primary'>View The List</button>
            </div>
            <div className="book-image">
                 <img src={bookimg} alt="" />
            </div>
        </div>
    );
};

export default Banner;