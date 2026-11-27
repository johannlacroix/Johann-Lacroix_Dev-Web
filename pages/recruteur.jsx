import PagesMetaHead from '../components/PagesMetaHead';
import ShowcaseGrid from '../components/projects/ShowcaseGrid';

function Recruteur() {
	return (
		<div className="page-wrap">
			<PagesMetaHead
				title="Parcours Recruteur | Johann Lacroix"
				description="Chef de projet digital et fonctionnel : besoins métier, coordination, développement web, tests et accompagnement utilisateurs."
				keywords="parcours recruteur, chef de projet digital, chef de projet fonctionnel, coordination, tests fonctionnels"
			/>

			<section className="section-space">
				<p className="text-blue-600 font-general-medium uppercase tracking-wide text-sm sm:text-base">
					Parcours recruteur
				</p>
				<h1 className="h1-display mt-4">
					Un profil pour faire avancer les projets digitaux et applicatifs
				</h1>
				<p className="body-copy mt-8">
					Je fais le lien entre les besoins métier, les utilisateurs et les
					équipes techniques. Clarification d&apos;une demande, coordination,
					contribution au développement, tests fonctionnels et accompagnement
					à la prise en main : mon rôle est de faire avancer concrètement les
					projets, au-delà de la seule création de sites.
				</p>
			</section>

			<section className="section-space section-divider">
				<h2 className="h2-display">Parcours</h2>
				<p className="body-copy mt-6">
					Mon parcours s&apos;est construit sur des projets concrets, en
					communication, en logistique puis sur des missions digitales et
					fonctionnelles. Symabat, Kapsloc et les outils en cours
					(Opti-Trajet, DayOrga, TermOS) illustrent ce lien entre cadrage,
					réalisation et suivi.
				</p>
				<div className="mt-8 card-soft">
					<p className="font-general-medium text-xl text-ternary-dark dark:text-primary-light">
						Kapsloc / Symabat — missions digitales et fonctionnelles
					</p>
					<p className="mt-3 leading-8 text-gray-700 dark:text-gray-200">
						Clarification des besoins, propositions de solutions,
						priorisation, coordination des prestataires et suivi client.
						Contribution majeure au développement de deux sites, tests
						fonctionnels, configuration et présentation de CMS (Strapi,
						Sanity) aux clients, avec guides utilisateurs.
					</p>
				</div>
				<div className="mt-6 card-soft">
					<p className="font-general-medium text-xl text-ternary-dark dark:text-primary-light">
						Centrale nucléaire du Blayais (EDF) — application de tickets de
						maintenance
					</p>
					<p className="mt-3 leading-8 text-gray-700 dark:text-gray-200">
						Contribution sous encadrement technique à une application de
						tickets de maintenance : démonstrations et recueil des besoins
						utilisateurs.{' '}
						<a
							href="https://www.edf.fr/centrale-nucleaire-blayais"
							target="_blank"
							rel="noopener noreferrer"
							className="text-blue-600 hover:underline"
						>
							Site EDF — Centrale du Blayais
						</a>
					</p>
				</div>
				<div className="mt-6 card-soft">
					<p className="font-general-medium text-xl text-ternary-dark dark:text-primary-light">
						Magequip — logistique et processus
					</p>
					<p className="mt-3 leading-8 text-gray-700 dark:text-gray-200">
						Expérience opérationnelle en commandes, stocks et expéditions,
						avec amélioration des données et des processus dans Sage.
					</p>
				</div>
			</section>

			<section className="section-space section-divider">
				<h2 className="h2-display">Compétences</h2>
				<div className="mt-8 card-soft">
					<ul className="grid gap-3 leading-8 text-gray-700 dark:text-gray-200">
						<li>
							Coordination fonctionnelle : besoins métier, priorisation et
							suivi
						</li>
						<li>
							Développement web, contenus et SEO : contribution concrète à la
							réalisation
						</li>
						<li>Tests fonctionnels et coordination des intervenants</li>
						<li>
							Accompagnement utilisateurs : démonstrations, CMS et guides de
							prise en main
						</li>
					</ul>
				</div>
			</section>

			<ShowcaseGrid
				title="Projets"
				intro="Clients, missions et projets professionnels en cours, présentés avec le besoin et mon rôle."
			/>

			<section className="section-space section-divider">
				<h2 className="h2-display">Posture collaborateur</h2>
				<p className="body-copy mt-6">
					Je privilégie la clarté, la fiabilité et une communication simple.
					J&apos;aime travailler en équipe, garder le cap sur les priorités et
					faire avancer les projets sans complexifier inutilement.
				</p>
				<div className="mt-8 flex flex-col sm:flex-row gap-4">
					<a
						href="mailto:johann.lacroix@gmail.com"
						className="cta-primary"
					>
						Me contacter par email
					</a>
					<a
						href="https://www.linkedin.com/in/johannlacroix"
						target="__blank"
						className="cta-secondary"
					>
						Voir mon LinkedIn
					</a>
				</div>
			</section>
		</div>
	);
}

export default Recruteur;
