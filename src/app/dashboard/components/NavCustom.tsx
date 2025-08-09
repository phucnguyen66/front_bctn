'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faUser, faMoneyBill, faMinusCircle, faGavel, faChartLine, faFileInvoiceDollar, faGift, faChalkboardTeacher, faSignOutAlt, faHistory, faChartBar } from '@fortawesome/free-solid-svg-icons';
import { useRouter, usePathname } from 'next/navigation';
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
    const pathname = usePathname();

    return (
        <div className='items-center justify-center h-auto font-[]'>
            <div className='flex w-full bg-SecPNS min-h-[50px] p-4 justify-start gap-2'>
                {listNavprops.map((nav, index) => (
                    <div
                        key={index}
                        className={
                            `content-center p-2 cursor-pointer rounded 
                            ${pathname === nav.link ? 'bg-PriPNS text-white' : 'bg-gray-300 text-PriPNS hover:bg-gray-300 hover:text-white'}`
                        }
                        onClick={() => {
                            if (nav.link && nav.link !== pathname) {
                                router.push(nav.link);
                            }
                        }}>
                        {nav.title}
                    </div>
                ))}
            </div>
        </div>
    );
}
