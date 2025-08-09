import React from 'react';
import Header from '@/app/dashboard/components/Header';
import NavCustom from '../components/NavCustom';

export default function Layout({ children }: { children: React.ReactNode }) {
    const listNavpropstest = [
        { title: 'Quản lý hồ sơ bảo hiểm', link: '/dashboard/module_EmployeeManagement/InsuranceManagement' },
        { title: 'Quản lý hồ sơ nhân sự', link: '/dashboard/module_EmployeeManagement/ProfileManagement' },
        { title: 'Chức năng 3', link: '/dashboard/module_EmployeeManagement/#' },
        { title: 'Chức năng 4', link: '/dashboard/module_EmployeeManagement/#' },
    ]
    return (
        <div className=''>
            {/* Layout content here */}
            <NavCustom listNavprops={listNavpropstest} />

            {children}
        </div>
    );
}
