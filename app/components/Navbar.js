"use client";
import Link from 'next/link';
import { useAuth } from '../context/authContext';

const Navbar = () => {
    const { user, signOut } = useAuth();

    return (
        <nav className="bg-green-500 p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-white text-lg font-bold">
                    FriendsInFlats
                </Link>
                <div className="flex space-x-4">
                    <Link href="/" className="text-white">
                        Home
                    </Link>
                    {!user ? (
                        <>
                            <Link href="/login" className="text-white">
                                Login
                            </Link>
                            <Link href="/signup" className="text-white">
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/addApartment" className="text-white">
                                Add Apartment
                            </Link>
                            <span className="text-white">
                                {`Hello, ${user.email.split('@')[0]}`}
                            </span>

                            <button
                                onClick={signOut}
                                className="text-white"
                            >
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
