import Image from 'next/image';
import { showcaseProjects } from '../../data/showcaseProjects';

function ShowcaseGrid({
	title = 'Réalisations',
	intro = 'Des projets clients et des outils professionnels menés de la clarification du besoin jusqu’à la mise en œuvre.',
	limit = null,
}) {
	const projects = limit
		? showcaseProjects.slice(0, limit)
		: showcaseProjects;

	return (
		<section className="section-space section-divider">
			<h2 className="h2-display">{title}</h2>
			{intro ? <p className="body-copy mt-6 max-w-[42rem]">{intro}</p> : null}

			<div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{projects.map((project) => {
					const CardTag = project.url ? 'a' : 'div';
					const cardProps = project.url
						? {
								href: project.url,
								target: '_blank',
								rel: 'noopener noreferrer',
						  }
						: {};

					return (
						<CardTag
							key={project.id}
							{...cardProps}
							className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
						>
							<div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
								{project.image.endsWith('.svg') ? (
									<img
										src={project.image}
										alt={`Aperçu — ${project.title}`}
										className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
									/>
								) : (
									<Image
										src={project.image}
										alt={`Aperçu — ${project.title}`}
										fill
										sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
										className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
									/>
								)}
							</div>
							<div className="p-5 sm:p-6">
								<p className="text-xs font-general-medium uppercase tracking-wide text-blue-600">
									{project.badge}
								</p>
								<h3 className="mt-2 font-general-medium text-xl text-slate-900">
									{project.title}
								</h3>
								<p className="mt-3 text-sm leading-6 text-slate-600">
									<span className="font-medium text-slate-800">Besoin :</span>{' '}
									{project.need}
								</p>
								<p className="mt-2 text-sm leading-6 text-slate-600">
									<span className="font-medium text-slate-800">Rôle :</span>{' '}
									{project.role}
								</p>
							</div>
						</CardTag>
					);
				})}
			</div>
		</section>
	);
}

export default ShowcaseGrid;
