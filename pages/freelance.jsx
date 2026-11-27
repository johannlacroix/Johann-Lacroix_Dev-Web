import PagesMetaHead from '../components/PagesMetaHead';
import ShowcaseGrid from '../components/projects/ShowcaseGrid';

function Freelance() {
	return (
		<div className="page-wrap">
			<PagesMetaHead
				title="Parcours Freelance | Johann Lacroix"
				description="Clarifier un besoin, contribuer à un outil ou un site, coordonner les intervenants et accompagner la prise en main."
				keywords="freelance digital, chef de projet fonctionnel, site web, coordination, accompagnement utilisateurs"
			/>

			<section className="section-space">
				<p className="text-blue-600 font-general-medium uppercase tracking-wide text-sm sm:text-base">
					Parcours freelance
				</p>
				<h1 className="h1-display mt-4">
					Clarifier le besoin, réaliser et accompagner l&apos;usage
				</h1>
				<p className="body-copy mt-8">
					J&apos;aide les entreprises à clarifier leur besoin, à contribuer à
					la réalisation d&apos;un site ou d&apos;un outil numérique, à
					coordonner les intervenants et à accompagner la prise en main.
					Développement web, contenus et SEO restent des leviers concrets,
					au service d&apos;une solution utile.
				</p>
			</section>

			<section className="section-space section-divider">
				<h2 className="h2-display">Offre</h2>
				<div className="mt-8 card-soft">
					<ul className="grid gap-3 leading-8 text-gray-700 dark:text-gray-200">
						<li>
							Clarification du besoin et cadrage d&apos;une solution numérique
						</li>
						<li>
							Création ou refonte de site, avec contenus et SEO on-site
						</li>
						<li>
							Coordination des intervenants et tests fonctionnels
						</li>
						<li>
							Accompagnement utilisateurs, présentation d&apos;outils et
							évolutions progressives
						</li>
					</ul>
				</div>
			</section>

			<section className="section-space section-divider">
				<h2 className="h2-display">Bénéfices client</h2>
				<div className="mt-8 card-soft">
					<ul className="grid gap-3 leading-8 text-gray-700 dark:text-gray-200">
						<li>
							Un besoin clarifié avant de produire, pour éviter les détours
						</li>
						<li>
							Un interlocuteur qui relie métier, réalisation et usage
						</li>
						<li>
							Un site ou un outil plus lisible, maintenable et orienté usage
						</li>
						<li>
							Un accompagnement concret à la prise en main, sans jargon
							inutile
						</li>
					</ul>
				</div>
			</section>

			<ShowcaseGrid
				title="Exemples concrets"
				intro="Sites clients, missions et projets professionnels en cours que j’ai initiés, avec l’appui de Kapsloc le cas échéant."
			/>

			<section className="section-space section-divider">
				<h2 className="h2-display">Parlons de votre projet</h2>
				<p className="body-copy mt-6">
					Vous avez un besoin à clarifier, un site ou un outil à faire
					avancer, ou une prise en main à accompagner ? Je peux vous proposer
					une première orientation concrète.
				</p>
				<div className="mt-8 flex flex-col sm:flex-row gap-4">
					<a
						href="mailto:johann.lacroix@gmail.com"
						className="cta-primary"
					>
						Discuter de mon projet
					</a>
					<a
						href="https://www.linkedin.com/in/johannlacroix"
						target="__blank"
						className="cta-secondary"
					>
						LinkedIn
					</a>
				</div>
			</section>
		</div>
	);
}

export default Freelance;
