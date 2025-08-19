'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {

  const router = useRouter();

  useEffect(() => {

<<<<<<< Updated upstream
    router.push('/dashboard/');
=======
    router.push('/login/login');
>>>>>>> Stashed changes

  }, []);

  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>

    </div>
  );
}
