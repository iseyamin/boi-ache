import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { dhor } from '../../utilities/utility';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const RWlist = () => {
    const datas= useLoaderData();

    const[books, setBooks]=useState([]);
    
    useEffect(()=>{
         const haveData= dhor();
        
            const filteredd= datas.filter(i=>haveData.includes(i.bookId))
            setBooks(filteredd)
         
    },[datas])
    console.log(books)
    
    return (
        <div>
           <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <h2>Coming</h2>
    </TabPanel>
    <TabPanel>
      <div>
        {
            books.map(book=>
                <div key={book.bookId} className="hero bg-base-200 min-h-screen">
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
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
            )
        }
      </div>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default RWlist;