import React, { useContext, useEffect, useRef, useState } from "react";
import { Article } from "../components/Article";
import { getNews } from "../utility/apiCalls/apiCalls";
import { cleanNews } from "../utility/apiCalls/apiCleaner";
import { UserContext } from "../utility/UserContext";

export const HomePage = () => {
	const { state, dispatch } = useContext(UserContext);
	const { loaded, section } = state
	const [failedSection, setFailedSection] = useState(null)
	const latestRequest = useRef(0)

	const loadNews = async () => {
		const request = ++latestRequest.current
		setFailedSection(null)
		const newsData = await getNews(section)
		// A slow answer can arrive after the reader picks another section or tries again
		if (request !== latestRequest.current) return
		const news = newsData && cleanNews(newsData)
		news ? dispatch({ state, action: { type: 'SETNEWS', value: news, section } }) : setFailedSection(section)
	}

	useEffect(() => {
		!loaded && loadNews()
	}, [dispatch, loaded, section, state])

	if (!loaded && failedSection === section) return (
		<section className='newspaper' role='alert'>
			<article className='article square'>
				<h2>The stories didn't load.</h2>
				<button className='read-button' onClick={loadNews}>Try again</button>
			</article>
		</section>
	)

	const articles = state.news.map((article) => article.title && <Article key={article.id} content={article} />)

	return (
		<section className='newspaper'>
			{articles}
		</section>
	)
}
