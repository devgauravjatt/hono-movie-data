import data from '../../filmyzilla27.json'
import { Window } from 'happy-dom'

data.slice(0, 1).forEach(async (movie) => {
	console.log('data is :- ', movie.link)

	const window = new Window()
	const document = window.document
	const res = await fetch(movie.link)
	const data = await res.text()
	document.body.innerHTML = data

	const imgSrc = document.querySelector('.imglarge')?.querySelector('img')?.src
	console.log(imgSrc)
})
