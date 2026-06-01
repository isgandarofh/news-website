import React from 'react'
import classes from "./firstSection.module.css"
import sectionImg from "../../../../public/img/Mask Group (1).png"
import likeIcon from "../../../../public/icon/Vector (16).png"
import shareIcon from "../../../../public/icon/Vector (17).png"
import favoriteIcon from "../../../../public/icon/Vector (18).png"
import WriterInfo from '../../UI/WriterInfo'

export default function FirstSection({posts}) {

    
    return (
        <div className='container'>
            <div className={classes.firstSection}>
                <div className={classes.firstSectionImg}>
                    <img width={650} src={sectionImg} alt="" />
                </div>
                <div className={classes.firstSectionText}>
                    <div className={classes.textHeader}>
                        <div className={classes.headerLeft}>
                            <span>Trending</span>
                        </div>
                        <div className={classes.headerRight}>
                            <img width={15} height={15} src={likeIcon} alt="" />
                            <img width={12}  height={15} src={shareIcon} alt="" />
                            <img width={10} height={15} src={favoriteIcon} alt="" />
                        </div>
                    </div>
                    <div className={classes.textTitle}>
                        <h1>Cake meme reflects coronavirus absurdity in a world where nothing is what it seems</h1>
                    </div>
                    <div className={classes.textParagraph}>
                        <p>Earlier this month, a viral video depicting hyper-realistic cakes as everyday items had folks on social media double-guessing every other post, and sometimes even their own realities, effectively launching the next meme : “Is this real or is this cake?”</p>
                    </div>
                    <WriterInfo time={"2"} writer={"By Lucy Hiddleston"} read={"4"}/>
                </div>
            </div>
        </div>
    )
}
