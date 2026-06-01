import React from 'react'
import classes from "./breakingNews.module.css"

export default function BreakingNews() {
  return (
    <div className='container'>
        <div className={classes.breakingNews}>
            <div className={classes.btn}>
                <button>Breaking News</button>
            </div>
            <div className={classes.text}>
                <p>Kanye West says he's running for president in 2020.</p>
            </div>
        </div>
    </div>
  )
}
