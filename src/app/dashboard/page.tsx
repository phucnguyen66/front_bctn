'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {

    const router = useRouter();

    useEffect(() => {
        router.push('dashboard/module_EmployeeManagement/InsuranceManagement/Health_Insurance/Profile');
    }, []);

    return (
        <div className='flex flex-col items-center justify-center min-h-screen'>

        </div>
    );
}
