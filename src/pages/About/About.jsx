import React from 'react';
import { Link } from 'react-router';
import { FaBookOpen, FaHeart, FaSortAmountDown, FaSearch } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import { APIProvider, Map } from '@vis.gl/react-google-maps';

const features = [
    {
        icon: <FaSearch />,
        title: 'Explore Books',
        desc: 'Browse a curated collection of books with their category, tags, rating and publishing year at a glance.',
    },
    {
        icon: <FaBookOpen />,
        title: 'Detailed Information',
        desc: 'Open any book to see its review, author, publisher, total pages and more before you decide to read it.',
    },
    {
        icon: <FaHeart />,
        title: 'Personal Wishlist',
        desc: 'Save books to your wishlist. Your list is stored in your browser, so it is still there when you come back.',
    },
    {
        icon: <FaSortAmountDown />,
        title: 'Sort Your List',
        desc: 'Organise your listed books by number of pages or by rating to find your next read faster.',
    },
];

const steps = [
    { no: '01', title: 'Browse', desc: 'Scroll through the books on the home page.' },
    { no: '02', title: 'View Details', desc: 'Click a book card to learn more about it.' },
    { no: '03', title: 'Add to Wishlist', desc: 'Save the books you want to read later.' },
    { no: '04', title: 'Manage', desc: 'Sort or remove books from the Listed Books page.' },
];

const tech = ['React', 'React Router', 'Tailwind CSS', 'daisyUI', 'React Tabs', 'React Toastify', 'SweetAlert2', 'React Icons'];

const About = () => {
    return (
        
       <div>
         <div className="px-6 md:px-16 py-12 space-y-16">
            <Helmet>
            <title>Boi-ache | About</title>
        </Helmet>
            {/* Hero */}
            <section className="text-center max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    About <span className="text-blue-500">Boi-ache</span> 📚
                </h1>
                <p className="text-gray-500 text-lg">
                    Boi-ache is a simple, friendly book-discovery app. Our goal is to help readers
                    find great books, keep track of what they want to read, and build a
                    bookshelf they are proud of.
                </p>
            </section>

            {/* Features */}
            <section>
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">What You Can Do</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map(f => (
                        <div key={f.title} className="card bg-base-100 border shadow-sm p-6 items-center text-center">
                            <div className="text-3xl text-blue-500 mb-3">{f.icon}</div>
                            <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                            <p className="text-sm text-gray-500">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="bg-base-200 rounded-2xl p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How It Works</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map(s => (
                        <div key={s.no} className="text-center">
                            <div className="text-4xl font-extrabold text-blue-500 mb-2">{s.no}</div>
                            <h3 className="font-semibold mb-1">{s.title}</h3>
                            <p className="text-sm text-gray-500">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tech stack */}
            <section className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Built With</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {tech.map(t => (
                        <span key={t} className="badge badge-outline badge-lg">{t}</span>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="text-center">
                <h2 className="text-xl font-semibold mb-4">Ready to find your next read?</h2>
                <Link to="/rwList" className="btn btn-primary rounded-3xl bg-blue-500">
                    View The List
                </Link>
            </section>
        </div>
        
           <Map
      style={{width: '50vw', height: '50vh'}}
      defaultCenter={{lat: 23.876, lng: 90.380}}
      defaultZoom={15}
      gestureHandling='greedy'
      disableDefaultUI
    />
       
       </div>
    


    );
};

export default About;