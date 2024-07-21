"use client";
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

export default function EditRoom() {

    return (
        <div className="max-w-md mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-5">Your Email is verified please login</h2>
            <Link href="/login">
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 mt-4 rounded"
                >
                    Login
                </button>
            </Link>
        </div>
    )
}