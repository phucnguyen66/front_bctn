import React from 'react';
import Header from '@/app/dashboard/components/Header';
import NavCustom from '../components/NavCustom';

export default function Layout({ children }: { children: React.ReactNode }) {
    const listNavpropstest = [
        { title: 'Quản lý hồ sơ bảo hiểm', link: '/dashboard/module_EmployeeManagement/InsuranceManagement' },
        { title: 'Quản lý hồ sơ nhân sự', link: '/dashboard/module_EmployeeManagement/InsuranceManagement' },
        { title: 'Chức năng 3', link: '/module_EmployeeManagement/#' },
        { title: 'Chức năng 4', link: '/module_EmployeeManagement/#' },
    ]
    return (
        <div>
            {/* Layout content here */}
            <NavCustom listNavprops={listNavpropstest} />

            {children}
        </div>
    );
}
