import React from 'react';
import Header from '@/app/dashboard/components/Header';
import NavCustom from '../components/NavCustom';

export default function Layout({ children }: { children: React.ReactNode }) {
    const listNavpropstest = [
        { title: 'Chức năng 1', link: '/dashboard/module_EmployeeTrainingManagement/#' },
        { title: 'Chức năng 2', link: '/dashboard/module_EmployeeTrainingManagement/#' },
        { title: 'Chức năng 3', link: '/dashboard/module_EmployeeTrainingManagement/#' },
        { title: 'Chức năng 4', link: '/dashboard/module_EmployeeTrainingManagement/#' },
    ]
    return (
        <div>
            {/* Layout content here */}
            <NavCustom listNavprops={listNavpropstest} />

            {children}
        </div>
    );
}
