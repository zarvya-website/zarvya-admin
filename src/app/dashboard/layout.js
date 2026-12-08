'use client'

import menu_items from "@/constants/menu";
import AppMenu from '@/components/menu';
import Link from 'next/link';
import { Dropdown } from 'react-bootstrap'
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

export default function DashboardLayout({ children }) {
    return (
        <>
            <div className="wrapper">
                <div className="navbar-custom">
                    <div className="container-fluid">
                        <div className='topbar'>
                            <ul className='topbar-menu'>
                                <li>
                                    <Dropdown>
                                        <Dropdown.Toggle className="nav-link">
                                            <h5>Howdy, userName</h5>
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            <div className="dropdown-header">
                                                <h6>Welcome !</h6>
                                            </div>
                                            <Dropdown.Item as={Link} href="#">
                                                <i className="ri-logout-box-line"></i>
                                                <span>Logout</span>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="leftside-menu">
                    <Link href='/dashboard' className="logo">Zarvya Handicrafts</Link>
                    <SimpleBar style={{ height: 'calc(100vh - 60px)' }}>
                        <AppMenu menuItems={menu_items} />
                    </SimpleBar>
                </div>
                <div className="content-page">
                    {children}
                    <footer>
                        <div className="container-fluid">
                            <div className="title">
                                <p>Zarvya Handicrafts © 2026 - All Rights Reserved</p>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    )
}