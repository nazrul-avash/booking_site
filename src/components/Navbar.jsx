import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <nav className='flex justify-between bg-white'>
            <ul className='flex gap-3 '>
                <li><Link href={'/'}>Home</Link></li>
                <li><Link href={'/add-destination'}>Destination</Link></li>
                <li><Link href={'/my-booking'}>My Bookings</Link></li>
            </ul>
            <div>
                <Image src='/assets/Wanderlast.png'
                height = {200}
                width ={200}
                alt='banner'
                ></Image>
            </div>

             <ul>
                <li><Link href={'/profile'}>Profile</Link></li>
                <li><Link href={'/login'}>Login</Link></li>
                <li><Link href={'/Signup'}>Signup</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;