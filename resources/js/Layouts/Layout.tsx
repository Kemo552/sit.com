import Footer from '@/Components/Footer';
import Navbar from '@/Components/Navbar';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {

    return (
        <div className="dark:bg-black dark:text-white bg-white text-black min-h-screen text-center md:text-left">
            <Navbar />
            <main className="relative w-full min-h-screen">
                {children}
            </main>
            <Footer />
        </div>
    );
}
