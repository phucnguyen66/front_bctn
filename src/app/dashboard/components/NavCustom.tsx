'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faUser, faMoneyBill, faMinusCircle, faGavel, faChartLine, faFileInvoiceDollar, faGift, faChalkboardTeacher, faSignOutAlt, faHistory, faChartBar } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';
config.autoAddCss = false

interface NavProps {
    title?: string;
    link?: string;

}

const listNavpropstest: NavProps[] = [
    { title: 'Chức năng 1', link: '#' },
    { title: 'Chức năng 2', link: '#' },
    { title: 'Chức năng 3', link: '#' },
    { title: 'Chức năng 4', link: '#' },
];






export default function NavCustom({ listNavprops }: { listNavprops: NavProps[] }) {
    const router = useRouter();
    const [selected, setSelected] = useState<number>(-1);

    return (
        <div className='items-center justify-center h-auto font-[]'>
            <div className='flex w-full bg-[#EFF2F7] text-[#EFF2F7] min-h-[50px] p-2 justify-start gap-2'>
                {
                listNavprops.map((nav, index) => (
                    <div
                        className={
                            `content-center p-2 cursor-pointer rounded 
                            ${selected === index ? 'bg-gray-700 text-white font-bold' : 'bg-gray-300 text-gray-700 hover:bg-gray-500 hover:text-white'}`
                        }
                        key={index}
                        onClick={() => {
                            setSelected(index);
                            router.push(nav.link || '#');
                        }}>
                       {nav.title}
                    </div>
                ))}
            </div>
        </div>
    );
}
