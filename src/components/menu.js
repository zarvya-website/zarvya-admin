'use client'

import { useState } from "react";
import Link from "next/link";
import { Collapse } from "react-bootstrap";

const AppMenu = ({menuItems}) => {

    const [openMenu, setOpenMenu] = useState(null);

    const handleToggle = (key) => {
        setOpenMenu(openMenu === key ? null : key);
    };

    return (
        <ul className="side-nav">
            {
                menuItems.map(item => {

                    const isActive = openMenu === item.key;

                    return (
                        <li className={`nav-item ${isActive ? 'active' : ''}`} key={item.key}>
                            {!item.children && (
                                <Link href={item.url} className="nav-link">
                                    <i className={item.icon}></i>
                                    <span> {item.label}</span>
                                </Link>
                            )}

                            {item.children && (
                                <>
                                    <Link className="nav-link" data-bs-toggle="collapse" href={`#${item.key}`} onClick={() => handleToggle(item.key)}>
                                        <i className={item.icon}></i>
                                        <span> {item.label}</span>
                                        <span className="menu-arrow"></span>
                                    </Link>

                                    <Collapse in={isActive}>
                                        <ul className="child-nav">
                                            {item.children.map(child => (
                                                <li className="child-nav-item" key={child.key}>
                                                    <Link href={child.url} className="nav-link"><i className={child.icon}></i>{child.label}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </Collapse>
                                </>
                            )}
                        </li>
                    )

                })
            }
        </ul>
    )
}

export default AppMenu;