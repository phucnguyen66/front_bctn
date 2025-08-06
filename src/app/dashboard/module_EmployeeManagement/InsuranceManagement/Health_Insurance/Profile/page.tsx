'use client';

import { useRouter } from 'next/navigation';

export default function Home() {

  const router = useRouter();

  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <h1 className='mb-4 text-lg font-semibold'>Trang hồ sơ bảo hiểm y tế</h1>
    </div>
  );
}
