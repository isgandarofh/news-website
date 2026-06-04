import React from 'react'
import classes from "./liveNewsSection.module.css"
import liveIcon from "../../../../public/icon/Group 281.png"
import liveCardImg from "../../../../public/img/Mask Group (2).png"

export default function LiveNewsSection({ data = [] }) {

    const liveNews = data[6]

    return (
        <div>
            <div className={classes.liveNewsSection}>

                <div className={classes.liveCard}>
                    <div className={classes.cardHeader}>
                        <p>Live</p>
                        <img width={26} src={liveIcon} alt="" />
                    </div>

                    <div className={classes.cardImg}>
                        <img
                            width={290}
                            src={liveNews?.urlToImage || liveCardImg}
                            alt={liveNews?.title}
                        />
                    </div>

                    <div className={classes.cardText}>
                        <p>{liveNews?.title}</p>
                    </div>
                </div>

                <div className={classes.locationCard}>
                    <div className={classes.title}>
                        <p>Location News</p>
                    </div>

                    <div className={classes.cardContent}>
                        <p>Get Location specific News</p>
                        <input
                            type="text"
                            placeholder="Enter Your Location"
                        />
                        <button>Submit</button>
                    </div>
                </div>

            </div>
        </div>
    )
}