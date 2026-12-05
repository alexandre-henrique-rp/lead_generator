import {
	ArrowRight,
	CheckCircle2,
	ExternalLink,
	FolderGit2,
} from "lucide-react";
import type { PortfolioCase, ProjectCategory } from "#/lib/landing-portfolio";

export interface LandingPortfolioProps {
	activeCategory: ProjectCategory;
	filteredCases: PortfolioCase[];
	onSelectCategory: (category: ProjectCategory) => void;
	onSelectProjectForQuote: (subject: string) => void;
}

const CATEGORY_TABS = [
	{ id: "todos", label: "Todos" },
	{ id: "sistemas", label: "Sistemas & MVPs" },
	{ id: "fintech", label: "Fintech & Web3" },
	{ id: "automacao", label: "Automação & IA" },
] as const;

export default function LandingPortfolio({
	activeCategory,
	filteredCases,
	onSelectCategory,
	onSelectProjectForQuote,
}: LandingPortfolioProps) {
	return (
		<section
			id="portfolio"
			aria-labelledby="portfolio-heading"
			className="landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-10 shadow-lg scroll-mt-28 lg:scroll-mt-24"
		>
			<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
				<div>
					<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
						04 / Portfólio
					</span>
					<h2
						id="portfolio-heading"
						className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5 mb-2"
					>
						<FolderGit2 className="w-6 h-6 text-indigo-400 shrink-0" />
						<span>Trabalhos Selecionados & Cases em Produção</span>
					</h2>
					<p className="text-slate-400 text-sm md:text-base">
						Projetos reais arquitetados e desenvolvidos para operar em produção
						com alta disponibilidade.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					{CATEGORY_TABS.map((tab) => {
						const isActive = activeCategory === tab.id;
						return (
							<button
								key={tab.id}
								type="button"
								aria-pressed={isActive}
								onClick={() => onSelectCategory(tab.id)}
								className={`min-h-11 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
									isActive
										? "bg-indigo-600 text-white"
										: "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
								}`}
							>
								{tab.label}
							</button>
						);
					})}

					<a
						href="https://github.com/alexandre-henrique-rp"
						target="_blank"
						rel="noreferrer"
						className="min-h-11 px-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
					>
						<span>Ver GitHub</span>
						<ArrowRight className="w-3.5 h-3.5 shrink-0" />
					</a>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
				{filteredCases.map((project) => (
					<article
						key={project.id}
						className="group rounded-xl overflow-hidden border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-all flex flex-col justify-between shadow-md hover:shadow-xl min-w-0"
					>
						<div>
							{/* Preview Visual do Projeto com Badges em Flex wrap sem colisão */}
							{project.image ? (
								<div className="aspect-[16/10] w-full bg-slate-950 relative overflow-hidden border-b border-slate-800/80">
									<img
										src={project.image}
										alt={project.imageAlt}
										loading="lazy"
										width={640}
										height={360}
										className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
									/>

									<div className="absolute inset-x-3 top-3 z-10 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none">
										<span className="px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded-full bg-slate-950/90 text-slate-200 border border-slate-700 backdrop-blur-md">
											{project.roleBadge}
										</span>
										<span className="px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-500/40 backdrop-blur-md inline-flex items-center gap-1.5">
											<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
											<span>{project.categoryLabel}</span>
										</span>
									</div>
								</div>
							) : (
								<div className="min-h-[240px] aspect-[16/10] w-full bg-slate-950 relative border-b border-slate-800/80 flex items-end sm:items-center justify-center p-4 pt-14 sm:p-6 sm:pt-14">
									<div className="absolute inset-x-3 top-3 z-10 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none">
										<span className="px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded-full bg-slate-950/90 text-slate-200 border border-slate-700 backdrop-blur-md">
											{project.roleBadge}
										</span>
										<span className="px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-500/40 backdrop-blur-md inline-flex items-center gap-1.5">
											<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
											<span>{project.categoryLabel}</span>
										</span>
									</div>

									<div className="w-full max-w-xs rounded-xl border border-slate-800 bg-slate-900 p-3.5 sm:p-4 space-y-2.5 shadow-lg">
										<div className="flex items-center justify-between border-b border-slate-800 pb-2 gap-2">
											<span className="text-xs font-mono text-pink-400 truncate">
												whatsapp-ai-agent.ts
											</span>
											<span className="text-[11px] font-mono text-emerald-400 shrink-0">
												● online
											</span>
										</div>
										<div className="p-2.5 rounded-lg bg-slate-950 text-xs text-slate-300 border border-slate-800">
											Olá! Gostaria de agendar uma demonstração e receber
											proposta.
										</div>
										<div className="p-2.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-xs text-indigo-200 ml-4 sm:ml-6">
											Lead qualificado! Horário reservado na agenda e resumo
											enviado ao comercial.
										</div>
									</div>
								</div>
							)}

							<div className="p-5 sm:p-6">
								<h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-white transition-colors">
									{project.title}
								</h3>
								<p className="text-sm text-slate-400 leading-relaxed mb-4">
									{project.description}
								</p>
								<div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 inline-flex items-center gap-1.5">
									<CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
									<span>{project.highlight}</span>
								</div>
							</div>
						</div>

						{/* Rodapé do Card: Tags da Stack à esquerda + Botão Quadrado Seta à direita */}
						<div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-3">
							<div className="flex flex-wrap gap-1.5 min-w-0">
								{project.tags.map((tag) => (
									<span
										key={tag}
										className="px-2.5 py-1 text-xs font-mono rounded-md bg-slate-950 text-slate-300 border border-slate-800"
									>
										{tag}
									</span>
								))}
							</div>

							{project.liveUrl ? (
								<a
									href={project.liveUrl}
									target="_blank"
									rel="noreferrer"
									aria-label={`Visitar projeto ${project.title}`}
									className="w-11 h-11 rounded-lg border border-slate-700 bg-slate-900 hover:bg-indigo-600 hover:border-indigo-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
								>
									<ExternalLink className="w-4 h-4" />
								</a>
							) : (
								<button
									type="button"
									onClick={() =>
										onSelectProjectForQuote(
											`Projeto similar a: ${project.title}`,
										)
									}
									aria-label={`Solicitar projeto similar a ${project.title}`}
									className="w-11 h-11 rounded-lg border border-slate-700 bg-slate-900 hover:bg-pink-600 hover:border-pink-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
								>
									<ArrowRight className="w-4 h-4" />
								</button>
							)}
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
