'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faMoneyBill, faMinusCircle, faGavel, faChartLine, faFileInvoiceDollar, faGift, faChalkboardTeacher, faSignOutAlt, faHistory, faChartBar, faList, faUsers } from '@fortawesome/free-solid-svg-icons';
import { useRouter, usePathname } from 'next/navigation';
config.autoAddCss = false

interface HeaderProps {
    title?: string;

}

export default function Header({ title }: HeaderProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [selected, setSelected] = useState<number>(-1);

    const modules = [
        { icon: faUsers, label: 'QUẢN LÝ CÔNG TÁC TUYỂN DỤNG', link: '/dashboard/module_HiringManagement' },
        { icon: faUser, label: 'QUẢN LÝ HỒ SƠ NHÂN SỰ', link: '/dashboard/module_EmployeeManagement' },
        { icon: faMoneyBill, label: 'QUẢN LÝ PHỤ CẤP', link: '/dashboard/module_AllowanceManagement' },
        { icon: faMinusCircle, label: 'QUẢN LÝ CÁC KHOẢNG TRỪ', link: '/dashboard/module_DeductionManagement' },
        { icon: faGavel, label: 'QUẢN LÝ CHẾ ĐỘ CHÍNH SÁCH', link: '/dashboard/module_PolicyManagement' },
        { icon: faChartLine, label: 'ĐÁNH GIÁ HIỆU SUẤT CÔNG VIỆC', link: '/dashboard/module_PerformanceEvaluation' },
        { icon: faFileInvoiceDollar, label: 'QUẢN LÝ BẢNG LƯƠNG', link: '/dashboard/module_PayrollManagement' },
        { icon: faGift, label: 'QUẢN LÝ CÁC KHOẢN PHÚC LỢI', link: '/dashboard/module_WelfareManagement' },
        { icon: faChalkboardTeacher, label: 'QUẢN LÝ ĐÀO TẠO NHÂN SỰ', link: '/dashboard/module_EmployeeTrainingManagement' },
        { icon: faSignOutAlt, label: 'QUẢN LÝ NGHỈ VIỆC', link: '/dashboard/module_LeaveManagement' },
        { icon: faHistory, label: 'QUẢN LÝ LỊCH SỬ CÔNG TÁC', link: '/dashboard/module_WorkHistoryManagement' },
        { icon: faList, label: 'QUẢN LÝ DANH MỤC', link: '/dashboard/module_CategoryManagement' },
        { icon: faChartBar, label: 'BÁO CÁO THỐNG KÊ', link: '/dashboard/module_StatisticalReport' },
    ];

    return (
        <div className='items-center justify-center h-auto bg-gray-100 font-[]'>
            <div className='flex flex-col w-full bg-white shadow-md rounded-lg'>

                {/*thanh thông tin nv*/}
                <div className='w-full p-3 bg-linear-to-r from-[#878E96] to-PriPNS shadow-md'>
                    <div className='grid grid-cols-3 gap-4 text-white content-center items-center'>
                        {/* <FontAwesomeIcon icon={faSchool} className='text-[32px]' /> */}
                        <Image src={"/image/logo/logo.png"} alt="Logo" width={160} height={84} />
                        <p className='text-[25px] font-semibold text-center '> {title}</p>
                        <div className='flex justify-end items-center gap-4 text-right'>
                            <p className='text-[16]'>Mã NV: 123456</p>
                            <p className='text-[16]'>Chức danh: Quản trị viên</p>
                            <p className='text-[16]'>Tên: Nguyễn Văn A</p>
                            <FontAwesomeIcon icon={faSignOutAlt} className='text-[40px] text-red-400 hover:cursor-pointer hover:text-red-700 hover:scale-[110%] duration-300' />

                        </div>
                    </div>
                </div>
                

                {/*thanh danh sách module */}
                <div className='w-full p-4 bg-[#FFF] shadow-md'>
                    <div className='flex justify-center gap-4 text-PriPNS'>
                        
                        {modules.map((mod, idx) => (
                            <div
                                key={idx}
                                className={
                                    `bg-SecPNS w-[135px] flex flex-col items-center gap-2 cursor-pointer p-2 border-l-4 border-r-4 border-gray-300 rounded-md
                                    hover:bg-gray-300 
                                    ${pathname === mod.link || pathname.startsWith(mod.link)
                                        ? ' text-SecPNS bg-[#49636E] hover:bg-gray-300'
                                        : ''}`
                                }
                                onClick={() => {
                                    if (mod.link && !(pathname === mod.link || pathname.startsWith(mod.link))) {
                                        router.push(mod.link);
                                    }
                                }}
                            >
                                <FontAwesomeIcon icon={mod.icon} className='text-[40px]' />
                                <span className='text-center text-[13px]'>{mod.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
