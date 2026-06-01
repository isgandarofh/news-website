import React, { useEffect, useState } from 'react'
import BreakingNews from "../components/BreakingNews/BreakingNews";
import FirstSection from "../components/FirstSection/FirstSection";
import NewsContent from "../components/NewsContent/NewsContent";
import EditorsPicks from '../components/EditorsPicks/EditorsPicks';
import axios from 'axios';
export default function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios
            .get(
                "https://newsapi.org/v2/everything?q=health&apiKey=b6088b027f9b46bf8ada6ec88c80afcd"
            )
            .then((response) => {
                console.log(response.data);
                setPosts(response.data.articles);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);


    console.log(posts);

    return (
        <div>
            <div>

                <FirstSection data={posts} />
                <BreakingNews />
                <NewsContent />
                <EditorsPicks />

            </div>
        </div>
    )
}
