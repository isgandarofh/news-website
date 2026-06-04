import React from 'react'
import classes from "./editorsPicks.module.css"
import starIcon from "../../../../public/icon/Vector (20).png"
import cardImg1 from "../../../../public/img/Mask Group (5).png"
import cardImg2 from "../../../../public/img/Mask Group (6).png"
export default function EditorsPicks({ data }) {

    return (
        <div className='container'>
            <div className={classes.editorsPicks}>
                <div className={classes.title}>
                    <p>Editor’s Picks</p>
                    <img width={15} src={starIcon} alt="" />
                </div>
                <div className={classes.cards}>
                    {data.slice(8, 10).map((item,index) => (
                        <div className={classes.card}>
                            <div key={index} className={classes.cardImg}>
                                <img width={250} src={item.urlToImage} alt={item.title} />
                            </div>
                            <div className={classes.cardText}>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
