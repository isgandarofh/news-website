import React from 'react'
import classes from "./newsDetailPage.module.css"
import newsImg from "../../../public/img/Mask Group (4).png"
import authorImg from "../../../public/img/Mask Group (7).png"
import WriterInfo from '../UI/WriterInfo'
import nextNewsImg from "../../../public/img/image 60.png"
import nextNewsImg2 from "../../../public/img/image 61.png"
import likeIcon from "../../../public/icon/Vector (16).png"
import commentIcon from "../../../public/icon/Vector (21).png"
import shareIcon from "../../../public/icon/Vector (17).png"
import favIcon from "../../../public/icon/Vector (18).png"
import moreIcon from "../../../public/icon/Vector (22).png"
import relatedCardImg from "../../../public/img/image 55.png"
import redLikeIcon from "../../../public/icon/Vector (19).png"
import DetailPageCard from '../components/NewsDetailPage/DetailPageCard'
import { useLocation } from "react-router-dom";


export default function NewsDetailPage() {

  const { state } = useLocation();
  const article = state?.article;
  const articles = state?.articles || [];

    console.log(state)
    console.log(articles);
    
  return (

    <div className={classes.newsDetailPage}>
      <div className={classes.detailFirstSection}>
        <div className="container">
          <div className={classes.detailedContentContainer}>
            <h1>{article?.title}</h1>
            <img src={article?.urlToImage} alt={article?.title} />
          </div>
        </div>

      </div>

      <div className={classes.detailedContent}>
        <div className={classes.detailedContentContainer}>
          <div className={classes.detailedTexts}>
            <div className={classes.newsActionsLeft}>
              <div className={classes.text}>
                <img width={20} src={likeIcon} alt="" />
                <span>28</span>
              </div>
              <div className={classes.text}>
                <img width={20} src={commentIcon} alt="" />
                <span>21 </span>
              </div>
              <img width={14} src={shareIcon} alt="" />
              <img width={12} src={favIcon} alt="" />

            </div>
            <WriterInfo time="12" writer={article?.author || "Unknown Author"} read="4" />
            <p>{article?.description}</p>

            <div className={classes.signUpBox}>
              <h4>Sign up for The NBC News Newsletter</h4>
              <span>By Caroline Casey</span>
              <p>A weekly, ad-free newsletter that helps 786,000+ readers stay in the know, be productive, and think more critically about the world. Take a look</p>
              <button>Get this Newsletter</button>
            </div>
            <div className={classes.newsHashtag}>
              <div className={classes.hashtagBox}>
                <span>NBCBLK</span>
              </div>
              <div className={classes.hashtagBox}>
                <span>Trending</span>
              </div>
              <div className={classes.hashtagBox}>
                <span>Lewis</span>
              </div>
              <div className={classes.hashtagBox}>
                <span>Freebie</span>
              </div>
            </div>
            <div className={classes.newsActionsInfo}>
              <div className={classes.actionsLeft}>
                <div className={classes.left}>
                  <img width={27} src={likeIcon} alt="" />
                  <span>28</span>
                </div>
                <div className={classes.left}>
                  <img width={26} src={commentIcon} alt="" />
                  <span>21 responses</span>
                </div>

              </div>
              <div className={classes.actionsRight}>
                <div className={classes.right}>
                  <img width={14} src={shareIcon} alt="" />
                  <span>72</span>
                </div>
                <img width={12} src={favIcon} alt="" />
                <img width={18} src={moreIcon} alt="" />
              </div>
            </div>
            {
              <div className={classes.authorInfo}>
              <div className={classes.authorImg}>
                <img width={80} src={authorImg} alt="" />
              </div>
              <div className={classes.authorText}>
                <span>Author</span>
                <h3>Caroline Casey</h3>
                <p>Caroline Casey is an award-winning social activist and founder of <span>The Valuable 500</span>, a global movement aimed at getting 500 companies to commit to disability inclusion. </p>
              </div>
              <div className={classes.authorBtn}>
                <button>Follow</button>
              </div>
            </div>
            }
          </div>
          <div className={classes.rightCards}>
            <div className={classes.rightCardsTitle}>
              <h2>Recommended for you</h2>
            </div>
            
            {/* <DetailPageCard /> */}

          </div>
        </div>
        <div className='container'>
          <div className={classes.relatedSection}>
            <div className={classes.relatedTitle}>
              <h5>Related Topics</h5>
            </div>
            <div className={classes.relatedCards}>
              {articles.slice(1,5).map((item,index)=>(
              <DetailPageCard key={index} article={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
