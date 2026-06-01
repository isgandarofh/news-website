import React from 'react'
import classes from "./footer.module.css"
import logo from "../../../../public/img/image 53.png"
export default function Footer() {
    return (
        <footer className={classes.footer}>
            <div className="container">
                <div className={classes.footerContent}>
                    <div className={classes.contentLeft}>
                        <img width={65} src={logo} alt="" />
                        <p>copyright  2020 | NBC NEWS</p>
                    </div>
                    <div className={classes.contentCenter}>
                        <p>Privacy Policy</p>
                        <p>Do not sell my personal info</p>
                        <p>Terms of Service</p>
                        <p>nbcnews.com Site Map</p>
                    </div>
                    <div className={classes.contentRight}>
                        <ul type = "none">
                            <li>About</li>
                            <li>Contact</li>
                            <li>Careers</li>
                            <li>Coupons</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}
