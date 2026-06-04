import React, { useState } from 'react'
import classes from "./newsContent.module.css"
import headerRightIcon from "../../../../public/icon/Group 273.png"
import LiveNewsSection from './LiveNewsSection'
import WriterInfo from '../../UI/WriterInfo'
import likeIcon from "../../../../public/icon/Vector (16).png"
import shareIcon from "../../../../public/icon/Vector (17).png"
import favIcon from "../../../../public/icon/Vector (18).png"
import cardImg1 from "../../../../public/img/Mask Group (3).png"
import { Link } from "react-router-dom";

export default function NewsContent({ data = [] }) {

    const [visibleCount, setVisibleCount] = useState(4)
    return (
        <div className='container'>
            <div className={classes.newsContent}>

                <div className={classes.newsCardsSection}>

                    <div className={classes.cardsSectionHeader}>
                        <div className={classes.headerLeft}>
                            <p>Latest Stories</p>
                            <p>Think</p>
                            <p>Health</p>
                        </div>

                        <div className={classes.headerRight}>
                            <img width={27} src={headerRightIcon} alt="" />
                        </div>
                    </div>

                    <div className={classes.newsCards}>
                        {data.slice(1, visibleCount + 1).map((item, index) => (
                            <Link to="/news-detail" state={{ article: item, articles: data }}>
                                <div key={index} className={classes.newsCard}>

                                    <div className={classes.cardImg}>
                                        <img
                                            src={item.urlToImage || cardImg1}
                                            alt={item.title}
                                        />
                                    </div>

                                    <div className={classes.cardText}>
                                        <h2>{item.title}</h2>

                                        <p>
                                            {item.description ||
                                                "No description available"}
                                        </p>

                                        <WriterInfo
                                            time="2"
                                            writer={item.author || "Unknown Author"}
                                            read="4"
                                        />
                                    </div>

                                    <div className={classes.line}></div>

                                    <div className={classes.cardActions}>
                                        <div className={classes.action}>
                                            <img width={16} src={likeIcon} alt="" />
                                            <p>28</p>
                                        </div>

                                        <div className={classes.action}>
                                            <img width={12} src={shareIcon} alt="" />
                                            <p>72</p>
                                        </div>

                                        <div className={classes.action}>
                                            <img width={10} src={favIcon} alt="" />
                                        </div>
                                    </div>

                                </div>
                            </Link>
                        ))}

                    </div>

                    {visibleCount < data.length - 1 && (
                        <div className={classes.moreBtn}>
                            <button
                                onClick={() =>
                                    setVisibleCount(prev => prev + 5)
                                }
                            >
                                View More
                            </button>
                        </div>
                    )}

                </div>

                <LiveNewsSection data={data} />
            </div>
        </div>
    )
}