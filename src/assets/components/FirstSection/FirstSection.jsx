import React from 'react'
import classes from "./firstSection.module.css"
import sectionImg from "../../../../public/img/Mask Group (1).png"
import likeIcon from "../../../../public/icon/Vector (16).png"
import shareIcon from "../../../../public/icon/Vector (17).png"
import favoriteIcon from "../../../../public/icon/Vector (18).png"
import WriterInfo from '../../UI/WriterInfo'

export default function FirstSection({ data }) {

    const article = data?.[5];

    return (
        <div className='container'>
            <div className={classes.firstSection}>  
                <div className={classes.firstSectionImg}>
                    <img
                        width={650}
                        src={article?.urlToImage}
                        alt={article?.title}
                    />
                </div>

                <div className={classes.firstSectionText}>
                    <div className={classes.textHeader}>
                        <div className={classes.headerLeft}>
                            <span>Trending</span>
                        </div>

                        <div className={classes.headerRight}>
                            <img width={15} height={15} src={likeIcon} alt="" />
                            <img width={12} height={15} src={shareIcon} alt="" />
                            <img width={10} height={15} src={favoriteIcon} alt="" />
                        </div>
                    </div>

                    <div className={classes.textTitle}>
                        <h1>{article?.title}</h1>
                    </div>

                    <div className={classes.textParagraph}>
                        <p>{article?.description}</p>
                    </div>

                    <WriterInfo
                        time={"2"}
                        writer={article?.author}
                        read={"4"}
                    />
                </div>
            </div>
        </div>
    );
}