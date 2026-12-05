import React from 'react';
import { Link } from 'react-router';
import { FaTwitter, FaYoutube, FaFacebookF, FaGithub } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10 mt-16">
            {/* Brand */}
            <aside>
                <h2 className="text-2xl font-bold text-blue-500">📚 Boi-ache</h2>
                <p className="max-w-md text-sm text-gray-500">
                    Discover books worth reading, save the ones you love, and keep your
                    reading journey organised, all in one place.
                </p>
            </aside>

            {/* Page links */}
            <nav className="grid grid-flow-col gap-6">
                <Link to="/" className="link link-hover">Home</Link>
                <Link to="/about" className="link link-hover">About</Link>
                <Link to="/rwList" className="link link-hover">Listed Books</Link>
            </nav>

            {/* Social links */}
            <nav>
                <div className="grid grid-flow-col gap-4 text-2xl">
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"
                       className="hover:text-blue-500 transition-colors">
                        <FaTwitter />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"
                       className="hover:text-red-500 transition-colors">
                        <FaYoutube />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"
                       className="hover:text-blue-600 transition-colors">
                        <FaFacebookF />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"
                       className="hover:text-gray-700 transition-colors">
                        <FaGithub />
                    </a>
                </div>
            </nav>

            {/* Copyright */}
            <aside>
                <p className="text-sm">
                    Copyright © {new Date().getFullYear()} - All rights reserved by Boi-ache
                </p>
            </aside>
        </footer>
    );
};

export default Footer;