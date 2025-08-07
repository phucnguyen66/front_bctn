'use client';

import NavCustom from '@/app/dashboard/components/NavCustom';
import Nav from '@/app/dashboard/components/NavCustom';
import { useRouter } from 'next/navigation';

export default function Home() {

  const router = useRouter();



  
  return (
    <div className='flex flex-col min-h-screen p-4 bg-white text-gray-700 shadow-md gap-4'>
      <div className='flex flex-col min-h-screen bg-white text-gray-700 shadow-md'>
        <h1 className='mb-4 text-lg font-semibold'>TRANG CHỈNH SỬA BẢO HIỂM Y TẾ</h1>

      </div>
    </div>
  );
}
