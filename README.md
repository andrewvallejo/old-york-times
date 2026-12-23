
# <div align='center'> The Old York Times 
</div> 

<p align='center'> Browse the new york times as if it were a News Paper.</p>

[Click Here](https://oldyorktimes.netlify.app) to view deployment!

	

       
<details>
    <summary>Disclosure</summary>
	This is a practice "take-home" skill test given by Turing. It was meant to emulate a real life scenario for the technical section of a developer interview. It was a total of four days. 
</details>

[A demo demonstrating the websites responsiveness and full use of keyboard controls ](https://user-images.githubusercontent.com/17935770/134593793-67c715fc-0e69-442d-a98b-d4ceb11fe807.mov)

## Features

- Browse the New York times in <sub>old</sub> fashion.
- View top, most current New York Times' articles 
- Navigate articles by filtering between newpaper sections
- Full detailed view of selected article with a link to the original article
- 100% ARIA passing in both WAVES & Lighthouse as seen in this [pull request](https://github.com/andrewvallejo/old-york-times/pull/9).

## Installation

You need Node 22 (22.12 or newer), [yarn](https://classic.yarnpkg.com) and your own [New York Times API key](https://developer.nytimes.com) with the Top Stories API turned on.

```sh
git clone git@github.com:andrewvallejo/old-york-times.git oyt
cd oyt
yarn
```

The key is only read by the Netlify Function in `netlify/functions/news.js`, so it never reaches the browser. It's called `NYT_API_KEY`:

- On Netlify, add it as an environment variable for the site.
- On your machine, put `NYT_API_KEY=your-key` in a `.env` file at the root of the project. Git ignores it.

Then run the site and the function together with the [Netlify CLI](https://docs.netlify.com/cli/get-started/):

```sh
npm i -g netlify-cli
netlify dev
```

`yarn start` runs the page alone, without the function, so no stories load.

## RoadMap

- Article grids on the homepage to respond like Jen Simmon's [Mondrian Grid](https://labs.jensimmons.com/2017/01-011C.html)
- Flesh out full details view in the article
- Update fonts & colors to resemble more of a real newspaper 
- Functional search bar

## Tech Stack

<div align='center'>  
<img src='https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square' alt='React Badge'>
<img src='https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000&style=flat-square' alt='JavaScript Badge'>
<img src='https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff&style=flat-square' alt='CSS3 Badge'>
<img src='https://img.shields.io/badge/Sass-C69?logo=sass&logoColor=fff&style=flat-square' alt='Sass Badge'> 
<img src= 'https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat' alt='Netlify Badge'>
</div> 

## Wireframe 

![wireframe](https://user-images.githubusercontent.com/17935770/134707431-9b9e5e76-81e9-4a80-af5b-dcafed053315.png)


## <div align=center> My Story </div>

Hi, I'm Andrew! I did this project as a practice 'take-home' skill test for Mod 4 of Turing. I was inspired to making a digital newspaper to be seen as an art piece! Due to the limits of time, this idea was not realized as of yet (9/24/2021).  

--- 
**Learning goals:**  My biggest learning goal (which I did not get to unfortuantely) was to emulate Jen Simmons' [Mondrian Grid](https://labs.jensimmons.com/2017/01-011C.html) , but with newspaper articles! Its funny since she suggested in her video this would be practical for a NYT website. Still, I wanted to learn how to do this! 

My small goals were to learn an a layer of complexity to how my components are ordered. I wanted each page to have its own 'hub' component, so the logic flows from App -> Page -> Components, where most of the data lives inside of Page. 

Also, to create a responsive website without relying on media queries.

**Challenges:** The CSS was surprisingly hard for this one. No media queries added some difficulty since the objective was new. I relied on clamp for most of it. I used one media query to hide / reveal elements at certain widths. I dont have very much experience in grid so I was only able to achieve a 'cleanish' layout but not the layout that I wanted. 

---

<p align='center'>
I hope you have enjoyed it! If you want to see more, check out my projects at [Github](https://www.github.com/andrewvallejo). You can also find me on [Linkedin](https://www.linkedin.com/in/andrewvallejo/). </p>





