import React from 'react'
import relatedCardImg from "../../../../public/img/image 55.png"
import redLikeIcon from "../../../../public/icon/Vector (19).png"
import favIcon from "../../../../public/icon/Vector (18).png"
import shareIcon from "../../../../public/icon/Vector (17).png"
import classes from "./detailPageCard.module.css"


export default function DetailPageCard({ article }) {
    console.log(article);
    
    if (!article) return null;
    return (
        <div className={classes.relatedCard}>
            <div className={classes.cardImg}>
                <img width={250} src={article.urlToImage} alt="" />
            </div>
            <div className={classes.cardBottom}>
                <div className={classes.cardText}>
                    <p>{article.description}</p>
                </div>
                <div className={classes.line}></div>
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
    )
}
