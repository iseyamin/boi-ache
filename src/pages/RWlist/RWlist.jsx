import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { dhor } from '../../utilities/utility';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import RWitem from '../RWitem/RWitem';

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
            books.map(book=><RWitem key={book.bookId} book={book}></RWitem>)
        }
      </div>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default RWlist;