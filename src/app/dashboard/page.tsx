'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {

    const router = useRouter();



    return (
        <div className='bg-white  min-h-screen text-gray-700 text-[50px] text-center'>
            Vui lòng chọn chức năng

        </div>
    );
}
