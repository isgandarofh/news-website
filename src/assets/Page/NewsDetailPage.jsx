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
export default function NewsDetailPage() {
  return (
    <div className={classes.newsDetailPage}>
      <div className={classes.detailFirstSection}>
        <div className="container">
          <div className={classes.detailedContentContainer}>
            <h1>John Lewis, civil rights giant, crosses infamous Selma bridge one final time</h1>
            <img src={newsImg} alt="" />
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
            <WriterInfo time="12" writer="By Carolina Cassey" read="4" />
            <p>Crowds watched solemnly as the body of Rep. John Lewis crossed the Edmund Pettus Bridge one final time, 55 years after the civil rights icon marched for peace and was met with brutality in Selma, Alabama.
              <br /><br />
              Body bearers from the U.S. armed forces placed the late Georgia congressman and civil rights icon onto a horse-drawn caisson Sunday at the Brown Chapel African Methodist Episcopal Church. From there, the public were allowed to line up to honor Lewis for about a half-mile to the foot of the bridge.
              <br /><br />
              Rep. Terri Sewell, D-Al., thanked Lewis’ family during a ceremony at the chapel for sharing the congressman with the public for so many years.
              <br /><br />
              “Our nation is better off because of John Robert Lewis,” she remarked. “My life is better, Selma is better, this nation and this world is better because of John Robert Lewis.”</p>
            <div className={classes.nextNewsTitle}>
              <h3>Solemn crowds watch as Lewis, who died earlier this month at the age of 80, is borne by caisson over Edmund Pettus Bridge</h3>
            </div>
            <div className={classes.nextNewsImg}>
              <img width={580} src={nextNewsImg} alt="" />
              <p>The casket of late U.S. Rep. John Lewis, a pioneer of the civil rights movement who died July 17, is carried outside the Brown Chapel A.M.E. Church, in Selma, Ala., on July 26, 2020.  <span>Christopher Aluka Berry / Reuters </span></p>
            </div>
            <p>Crowds waited for Lewis’ body at the foot of the bridge, where he was met by Alabama state troopers, who safely escorted him across and on to the state capitol.
              <br /><br />
              “His final march, that final crossing, so different than the first, speaks to the legacy that he leaves behind and the lives that he changed,” Sewell said. "It’s poetic justice that this time, Alabama state troopers will see John to his safety. "
              <br /><br />
              As the horse-drawn caisson approached the bridge, those in the masses on the sidewalk could be heard singing for Lewis. In an emotional moment, the voices stopped as Lewis' casket began to make its way across the bridge in silent reverence.
              <br /><br />
              Lewis, who died earlier this month at the age of 80, made his last journey across the Edmund Pettus Bridge with only his family to join him.
              <br /><br />
              Lewis' son, brothers and sister followed behind the caisson along Lewis' longtime chief of staff wearing shirts emblazoned with the words "Good Trouble," a nod to Lewis' view on activism.
            </p>

            <div className={classes.nextNewsImg}>
              <img width={580} src={nextNewsImg2} alt="" />
              <p>The casket of Rep. John Lewis moves over the Edmund Pettus Bridge by horse drawn carriage during a memorial service for Lewis in Selma, Ala., on July 26, 2020.
                <span>John Bazemore / AP</span></p>
            </div>
            <p>The 16-term lawmaker, often called the conscience of Congress, was a giant of the civil rights movement of the 1960s. Lewis was only 25 when he believed Alabama troopers would kill him on the peaceful march for voting rights across the bridge on March 7, 1965, known today as “Bloody Sunday.”
              <br /><br />
              Lewis suffered a fractured skull and was one of dozens of nonviolent protesters who were hospitalized. News coverage of the brutal beatings prompted increased pressure on Congress to pass the 1965 Voting Rights Act, to bar states from enforcing discriminatory laws that had long hindered prospective Black voters.
              <br /><br />
              And though Lewis is possibly best known for his march in Selma, he had already emerged as a leading voice in the fight for equal rights and had been arrested a number of times for the cause by that time.</p>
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
          </div>
          <div className={classes.rightCards}>
            <div className={classes.rightCardsTitle}>
              <h2>Recommended for you</h2>
            </div>
            <DetailPageCard />
            <DetailPageCard />

          </div>
        </div>
        <div className='container'>
          <div className={classes.relatedSection}>
            <div className={classes.relatedTitle}>
              <h5>Related Topics</h5>
            </div>
            <div className={classes.relatedCards}>
              <DetailPageCard />
              <DetailPageCard />
              <DetailPageCard />
              <DetailPageCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
