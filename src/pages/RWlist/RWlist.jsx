import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { bairkor, dhor } from '../../utilities/utility';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import RWitem from '../RWitem/RWitem';
import Swal from 'sweetalert2'
import { Helmet } from 'react-helmet-async';

const RWlist = () => {
    const datas= useLoaderData();

    const[books, setBooks]=useState([]);
    
    useEffect(()=>{
         const haveData= dhor();
        
            const filteredd= datas.filter(i=>haveData.includes(i.bookId))
            setBooks(filteredd)
         
    },[datas])

    const handleRemove=(bookId)=>{
      bairkor(bookId);
      const filtered= books.filter(b=>b.bookId !== bookId);
      setBooks(filtered);

       Swal.fire({
  title: 'Done',
  text: 'removed successfully',
  icon: 'error',
  confirmButtonText: 'Cool'
})
    }
    console.log(books)

    const[sort, setSort]=useState("");
    const handleSort=(type)=>{
      setSort(type);
      if(type === 'pages'){
        const sortedByPages=[...books].sort((a,b)=>a.totalPages - b.totalPages);
        setBooks(sortedByPages);
      }
      if(type === 'review'){
         const sortedByRatings=[...books].sort((a,b)=>b.rating - a.rating);
         setBooks(sortedByRatings)
      }
    }
    
    return (
        <div>
          <Helmet>
            <title>Boi-ache | Listed items</title>
          </Helmet>
          {/* dropdown */}
        <div className='flex justify-center'>
           <div className="dropdown dropdown-bottom dropdown-center ">
  <div tabIndex={0} role="button" className="btn m-1 bg-green-400 rounded-4xl">Sort by: {sort} ⬇️</div>
  <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort('pages')}>Pages</a></li>
    <li><a onClick={()=>handleSort('review')}>Review</a></li>
  </ul>
</div>
        </div>

           <Tabs>
    <TabList>
      <Tab>Wish List</Tab>
      <Tab>Read List</Tab>
    </TabList>

    <TabPanel>
      <div>
        {
            books.map(book=><RWitem key={book.bookId} book={book} handleRemove={handleRemove}></RWitem>)
        }
      </div>
      
    </TabPanel>
    <TabPanel>
      <h2>Coming</h2>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default RWlist;