import React from 'react'
import classes from "./editorsPicks.module.css"
import starIcon from "../../../../public/icon/Vector (20).png"
import cardImg1 from "../../../../public/img/Mask Group (5).png"
import cardImg2 from "../../../../public/img/Mask Group (6).png"
export default function EditorsPicks() {
  return (
    <div className='container'>
        <div className={classes.editorsPicks}>
            <div className={classes.title}>
                <p>Editor’s Picks</p>
                <img width={15} src={starIcon} alt="" />
            </div>
            <div className={classes.cards}>
                <div className={classes.card}>
                    <div className={classes.cardImg}>
                        <img width={250} src={cardImg1} alt="" />
                    </div>
                    <div className={classes.cardText}>
                        <h4>Serological surveys are being conducted to test for coronavirus antibodies. How useful are they?</h4>
                        <p>The authorities are hoping to find that a substantial proportion of the population has already been infected with the virus – and so is immune.</p>
                    </div>
                </div>
                 <div className={classes.card}>
                    <div className={classes.cardImg}>
                        <img width={250} src={cardImg2} alt="" />
                    </div>
                    <div className={classes.cardText}>
                        <h4>Making a mark in Asia: East Bengal’s 2003 Asean Cup win – a defining moment for Indian club football</h4>
                        <p>Beating some of the finest teams from South Asia, East Bengal became the first Indian club to win an officially recognised Asian football tournament.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
