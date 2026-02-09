import {defineConfig} from 'vitepress'
import {vocabulary} from "./vocabulary";


export default defineConfig({
	title: "War Inc Rising",
	description: "Information for everyone",
	locales: {
		root: {
			...{
				label: 'English',
				lang: 'en-US',
				link: '/en/',
				title: 'War Inc:Rising',
				description: 'Documentation in English',
			},
			...getConfiguration('en')
		},

		ru: {
			...{
				label: 'Русский',
				lang: 'ru-RU',
				link: '/ru/',
				title: 'War Inc:Rising',
				description: 'Документация на русском',
			},
			...getConfiguration('ru')
		}
	}
})


function getConfiguration(lang) {
	const t = getTranslator(lang)
	return {
		themeConfig: {
			nav: [
				{ text: t('clan_war'), link: `/${lang}/clan-war/index` }
			],
			sidebar: {
				[`/${lang}/`]: [
					{ text: t('clan_war'), link: `/${lang}/clan-war/index` },
					{ text: t('cooperative'), link: `/${lang}/cooperative/index` },
					{ text: t('about_us'), link: `/${lang}/about` }
				]
			},
			socialLinks: [
				{icon: 'github', link: 'https://github.com/Jenesius/warinc.pro'}
			]
		}
	}
}

function getTranslator(locale: string) {
	return (key) => vocabulary[key]?.[locale] || key;
}