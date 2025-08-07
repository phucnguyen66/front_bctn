import React from 'react';
import Header from '@/app/dashboard/components/Header';
import NavCustom from '../components/NavCustom';

export default function Layout({ children }: { children: React.ReactNode }) {
    const listNavpropstest = [
        { title: 'Chức năng 1', link: 'Profile' },
        { title: 'Chức năng 2', link: 'Edit' },
        { title: 'Chức năng 3', link: 'Profile' },
        { title: 'Chức năng 4', link: 'Profile' },
    ]
    return (
        <div>
            {/* Layout content here */}
            <NavCustom listNavprops={listNavpropstest} />

            {children}
        </div>
    );
}
