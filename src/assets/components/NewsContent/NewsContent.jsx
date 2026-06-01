import React from 'react'
import classes from "./newsContent.module.css"
import headerRightIcon from "../../../../public/icon/Group 273.png"
import LiveNewsSection from './LiveNewsSection'
import cardImg1 from "../../../../public/img/Mask Group (3).png"
import cardImg2 from "../../../../public/img/Mask Group (4).png"
import WriterInfo from '../../UI/WriterInfo'
import likeIcon from "../../../../public/icon/Vector (16).png"
import redLikeIcon from "../../../../public/icon/Vector (19).png"
import shareIcon from "../../../../public/icon/Vector (17).png"
import favIcon from "../../../../public/icon/Vector (18).png"
export default function NewsContent() {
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
                        <div className={classes.newsCard}>
                            <div className={classes.cardImg}>
                                <img src={cardImg1} alt="" />
                            </div>
                            <div className={classes.cardText}>
                                <h2>John Lewis to make final journey across Edmund Pettus Bridge in procession</h2>
                                <p>The body of the late US Rep. John Lewis on Sunday will make the final journey across the famous bridge in Selma, Alabama, where he helped lead a march for voting rights in 1965.</p>
                                <WriterInfo time="2" writer="By Lucy Hiddleston" read="4" />
                            </div>
                            <div className={classes.line}>
                            </div>
                            <div className={classes.cardActions}>
                                <div className={classes.action}>
                                    <img width={16} src={redLikeIcon} alt="" />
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
                        <div className={classes.newsCard}>
                            <div className={classes.cardImg}>
                                <img src={cardImg2} alt="" />
                            </div>
                            <div className={classes.cardText}>
                                <h2>John Lewis, civil rights giant, crosses infamous Selma bridge one final time</h2>
                                <p>Solemn crowds watch as Lewis, who died earlier this month at the age of 80, is borne by caisson over Edmund Pettus Bridge.</p>
                                <WriterInfo time="4" writer="By Caroline Casey" read="4" />
                            </div>
                            <div className={classes.line}>
                            </div>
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
                        <div className={classes.newsCard}>
                            <div className={classes.cardImg}>
                                <img src={cardImg2} alt="" />
                            </div>
                            <div className={classes.cardText}>
                                <h2>John Lewis, civil rights giant, crosses infamous Selma bridge one final time</h2>
                                <p>Solemn crowds watch as Lewis, who died earlier this month at the age of 80, is borne by caisson over Edmund Pettus Bridge.</p>
                                <WriterInfo time="4" writer="By Caroline Casey" read="4" />
                            </div>
                            <div className={classes.line}>
                            </div>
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
                        <div className={classes.newsCard}>
                            <div className={classes.cardImg}>
                                <img src={cardImg1} alt="" />
                            </div>
                            <div className={classes.cardText}>
                                <h2>John Lewis to make final journey across Edmund Pettus Bridge in procession</h2>
                                <p>The body of the late US Rep. John Lewis on Sunday will make the final journey across the famous bridge in Selma, Alabama, where he helped lead a march for voting rights in 1965.</p>
                                <WriterInfo time="2" writer="By Lucy Hiddleston" read="4" />
                            </div>
                            <div className={classes.line}>
                            </div>
                            <div className={classes.cardActions}>
                                <div className={classes.action}>
                                    <img width={16} src={redLikeIcon} alt="" />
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
                    </div>
                    <div className={classes.moreBtn}>
                        <button>View More</button>
                    </div>
                </div>
                <LiveNewsSection />
            </div>
        </div>
    )
}
