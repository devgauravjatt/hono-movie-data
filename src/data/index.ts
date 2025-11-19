import { XMLParser } from 'fast-xml-parser'

const sites = ['https://www.filmyzilla27.com/sitemap.xml']

sites.forEach(async (site) => {
	const siteHost = new URL(site).hostname
		.replace('www.', '')
		.replace('.com', '')

	const res = await fetch(site)
	const data = await res.text()
	const parser = new XMLParser()
	const parsedData = parser.parse(data)

	let urls = parsedData.urlset.url as { loc: string }[]

	// remove all url if category include
	urls = urls.filter((url) => !url.loc.includes('category'))

	// remove all url if 2025 is not include
	urls = urls.filter((url) => url.loc.includes('2025'))

	// set new obj with links
	const movies = urls.map((url) => ({
		link: url.loc,
		img: '',
		title: '',
		year: '',
		length: '',
		releaseDate: '',
		downloads: {
			'1080p': '',
			'720p': '',
		},
	}))

	Bun.write(`./${siteHost}.json`, JSON.stringify(movies))
})
