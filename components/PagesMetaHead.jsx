import Head from 'next/head';

function PagesMetaHead({ title, keywords, description }) {
	return (
		<Head>
			<meta
				name="viewport"
				content="width=device-width, initial-scale=1"
			/>
			<meta name="keywords" content={keywords} />
			<meta name="description" content={description} />
			<meta charSet="utf-8" />
			<link rel="icon" href="/favicon.ico" />
			<title>{title}</title>
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:type" content="website" />
			<meta name="twitter:card" content="summary" />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
		</Head>
	);
}

PagesMetaHead.defaultProps = {
	title: 'Johann Lacroix | Chef de projet digital et fonctionnel',
	keywords:
		'chef de projet digital, chef de projet fonctionnel, besoins métier, coordination, développement web, tests fonctionnels, accompagnement utilisateurs',
	description:
		'Projets digitaux et fonctionnels : besoins métier, coordination, développement web, tests et accompagnement utilisateurs. Découvrez le parcours et les réalisations de Johann Lacroix.',
};

export default PagesMetaHead;
