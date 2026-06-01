import React from 'react'
import classes from "./header.module.css"
import logo from "../../../../public/img/image 43.png"
import rightArr from "../../../../public/icon/Vector (12).png"
import profileIcon from "../../../../public/icon/Vector (13).png"
import searchIcon from "../../../../public/icon/Vector (14).png"
import menuIcon from "../../../../public/icon/Vector (15).png"

export default function Header() {
    return (
        <header className={classes.header}>
            <div className="container">
                <div className={classes.headerContent}>
                    <div className={classes.logo}>
                        <img width={45} src={logo} alt="logo" />
                    </div>
                    <div className={classes.headerMenu}>
                        <ul type="none">
                            <li><a href="">Corona Updates</a></li>
                            <li><a href="">Politics</a></li>
                            <li><a href="">Business</a></li>
                            <li><a href="">Sports</a></li>
                            <li><a href="">World</a></li>
                            <li><a href="">Travel</a></li>
                            <li><a href="">Podcasts <img width={12} src={rightArr} alt="arr" /></a></li>
                        </ul>
                    </div>
                    <div className={classes.headerActions}>
                        <div className={classes.profile}>
                            <img width={17} src={profileIcon} alt="" />
                        </div>
                        <div className={classes.search}>
                            <img width={20} src={searchIcon} alt="" />
                        </div>
                        <div className={classes.menu}>
                            <img width={20} src={menuIcon} alt="" />
                        </div>
                    </div>
                </div>

            </div>
        </header>
    )
}
