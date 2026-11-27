import Link from 'next/link';
import { FiArrowRight, FiBriefcase, FiMail } from 'react-icons/fi';
import PagesMetaHead from '../components/PagesMetaHead';
import ShowcaseGrid from '../components/projects/ShowcaseGrid';

export default function Home() {
	return (
		<div className="page-wrap">
			<PagesMetaHead
				title="Johann Lacroix | Chef de projet digital et fonctionnel"
				description="Projets digitaux et fonctionnels : besoins métier, coordination, développement web, tests et accompagnement utilisateurs. Découvrez le parcours et les réalisations de Johann Lacroix."
				keywords="chef de projet digital, chef de projet fonctionnel, besoins métier, coordination, développement web, tests fonctionnels, accompagnement utilisateurs"
			/>

			<section className="section-space">
				<div className="hero-shell">
					<p className="text-blue-600 font-general-medium text-sm sm:text-base uppercase tracking-wide">
						Johann Lacroix
					</p>
					<h1 className="h1-display mt-5">
						Chef de projet digital et fonctionnel
					</h1>
					<p className="hero-subtitle">
						Besoins métier · Coordination · Solutions numériques ·
						Accompagnement utilisateurs
					</p>
					<p className="body-copy mt-4">
						Je fais le lien entre les besoins métier, les utilisateurs et les
						équipes techniques. De la clarification d&apos;une demande à la mise
						en œuvre d&apos;une solution numérique, j&apos;associe coordination,
						développement web, tests fonctionnels et accompagnement à la prise
						en main.
					</p>
					<p className="body-copy mt-4">
						Mon parcours en communication et en logistique m&apos;aide à
						comprendre les usages, à structurer l&apos;information et à
						proposer des solutions concrètes.
					</p>

					<div className="mt-10 flex flex-col sm:flex-row gap-4">
						<Link href="/recruteur" className="cta-primary">
							<FiBriefcase />
							Recruter Johann
						</Link>
						<Link href="/freelance" className="cta-secondary">
							<FiArrowRight />
							Travailler avec moi
						</Link>
					</div>

					<div className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-7 text-sm sm:text-base">
						<a
							href="https://www.linkedin.com/in/johannlacroix"
							target="__blank"
							className="font-general-medium text-slate-700 hover:text-blue-600 duration-300"
						>
							LinkedIn
						</a>
						<a
							href="mailto:johann.lacroix@gmail.com"
							className="inline-flex items-center gap-2 font-general-medium text-slate-700 hover:text-blue-600 duration-300"
						>
							<FiMail />
							johann.lacroix@gmail.com
						</a>
					</div>
				</div>
			</section>

			<section className="section-space section-divider">
				<h2 className="h2-display">Ce que j&apos;apporte</h2>
				<div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
					<div className="card-soft">
						<p className="font-general-medium text-lg text-ternary-dark dark:text-primary-light">
							Clarification et coordination
						</p>
						<p className="mt-3 leading-7 text-gray-700 dark:text-gray-200">
							Besoins métier, priorisation, suivi des intervenants et lien
							avec les équipes techniques.
						</p>
					</div>
					<div className="card-soft">
						<p className="font-general-medium text-lg text-ternary-dark dark:text-primary-light">
							Solutions numériques
						</p>
						<p className="mt-3 leading-7 text-gray-700 dark:text-gray-200">
							Contribution au développement web, contenus, SEO et tests
							fonctionnels pour une mise en œuvre concrète.
						</p>
					</div>
					<div className="card-soft">
						<p className="font-general-medium text-lg text-ternary-dark dark:text-primary-light">
							Accompagnement utilisateurs
						</p>
						<p className="mt-3 leading-7 text-gray-700 dark:text-gray-200">
							Présentation des outils, guides et prise en main pour faciliter
							l&apos;usage au quotidien.
						</p>
					</div>
				</div>
			</section>

			<ShowcaseGrid />

			<section className="section-space section-divider">
				<div className="flex flex-col sm:flex-row gap-4">
					<Link href="/recruteur" className="cta-primary">
						<FiBriefcase />
						Recruter Johann
					</Link>
					<Link href="/freelance" className="cta-secondary">
						<FiArrowRight />
						Travailler avec moi
					</Link>
				</div>
			</section>
		</div>
	);
}
