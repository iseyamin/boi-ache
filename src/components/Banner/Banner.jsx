import React from 'react';
import bookimg from '../../assets/books.jpg'
import { useNavigate } from 'react-router';

const Banner = () => {
    const navigate= useNavigate();
  const handleView=()=>{
         navigate('/rwList')
  }

    return (
        <div className='flex flex-col-reverse justify-center items-center md:flex-row md:justify-between  px-28 py-10 gap-10'>
            <div className="text flex flex-col items-center md:items-start">
                 <h1 className='font-bold text-2xl text-center md:text-left md:text-5xl mb-5'>Books to freshen up your bookshelf</h1>
                 <button className='btn btn-primary rounded-3xl bg-blue-500 ' onClick={handleView}>View The List</button>
            </div>
            <div className="book-image">
                 <img src={bookimg} alt="" />
            </div>
        </div>
    );
};

export default Banner;