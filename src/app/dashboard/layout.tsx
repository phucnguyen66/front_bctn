import React from 'react';

import Header from '@/app/dashboard/components/Header';
export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {/* Layout content here */}

            <Header title='PHẦN MỀM HỖ TRỢ QUẢN LÝ'></Header>

            {children}
        </div>
    );
}
