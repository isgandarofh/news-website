import React from 'react'
import classes from "./writerInfo.module.css"
export default function WriterInfo({time,writer,read}) {
    return (
        <div className={classes.writerInfo}>
            <div className={classes.timeInfo}>
                <p>{time} hours ago</p>
            </div>
            <div className={classes.otherInfo}>
                <div className={classes.writer}>
                    <p>{writer}</p>
                </div>
                <div>|</div>
                <div className={classes.read}>
                    <p>{read}min read</p>
                </div>
            </div>
        </div>
    )
}
