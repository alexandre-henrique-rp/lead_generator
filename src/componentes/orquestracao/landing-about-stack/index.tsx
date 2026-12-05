import { ArrowRight, Clock, Code2, Mail, MapPin, User } from "lucide-react";
import { EXPERTISE_ITEMS } from "#/lib/landing-portfolio";

export interface LandingAboutStackProps {
	whatsappUrl: string;
}

export default function LandingAboutStack({
	whatsappUrl,
}: LandingAboutStackProps) {
	return (
		<section
			id="sobre"
			aria-labelledby="sobre-heading"
			className="landing-bento-grid scroll-mt-28 lg:scroll-mt-24"
		>
			{/* Card Esquerdo: Sobre Alexandre Henrique */}
			<article className="lg:col-span-5 landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-8 shadow-lg flex flex-col justify-between">
				<div>
					<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
						02 / Sobre
					</span>
					<h2
						id="sobre-heading"
						className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2.5 mb-5"
					>
						<User className="w-5 h-5 text-indigo-400 shrink-0" />
						<span>Sobre Alexandre Henrique</span>
					</h2>

					<p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
						Sou engenheiro de software full-stack com foco em construir
						ferramentas que resolvem problemas reais de faturamento, atendimento
						e operação. Liderei o desenvolvimento de ERPs com certificação
						ICP-Brasil, plataformas de telemedicina e fintechs em blockchain.
					</p>
					<p className="text-slate-400 text-sm leading-relaxed mb-6">
						Na <strong className="text-slate-200">King Dev Tec</strong>, atuo em
						duas frentes claras: entrego{" "}
						<strong className="text-slate-200">
							pequenos projetos rápidos
						</strong>{" "}
						para negócios locais venderem mais todos os dias e construo{" "}
						<strong className="text-slate-200">
							sistemas sob medida e MVPs
						</strong>{" "}
						para empresas e startups.
					</p>

					{/* Grid 2x2 de Informações Rápidas */}
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-slate-800/80 mb-6">
						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
								<User className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">Engenheiro</div>
								<div className="text-sm font-semibold text-slate-200">
									Alexandre Henrique
								</div>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
								<MapPin className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">Localização</div>
								<div className="text-sm font-semibold text-slate-200">
									SP · Atendimento Nacional
								</div>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
								<Mail className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">E-mail Direto</div>
								<div className="text-sm font-semibold text-slate-200 break-all">
									contato@kingdevtec.com
								</div>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
								<Clock className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">Disponibilidade</div>
								<div className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
									<span>Agenda Aberta</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-3">
					<a
						href={whatsappUrl}
						target="_blank"
						rel="noreferrer"
						className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-indigo-500/50 text-xs sm:text-sm font-semibold text-slate-200 transition-colors"
					>
						<span>Conversar diretamente comigo</span>
						<ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
					</a>
				</div>
			</article>

			{/* Card Direito: Especialidades & Stack de Engenharia */}
			<article className="lg:col-span-7 landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-8 shadow-lg flex flex-col justify-between">
				<div>
					<div className="landing-flex-bar mb-6">
						<h2 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2.5">
							<Code2 className="w-5 h-5 text-indigo-400 shrink-0" />
							<span>Especialidades & Domínio Técnico</span>
						</h2>
						<span className="text-xs font-mono text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 rounded-full shrink-0">
							Full-Stack · DevOps · AI Engineer
						</span>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
						{EXPERTISE_ITEMS.map((item) => (
							<div key={item.name} className="space-y-1.5 min-w-0">
								<div className="flex items-start sm:items-center justify-between text-sm gap-2">
									<div className="flex items-center gap-2 flex-wrap min-w-0">
										<span className="font-semibold text-slate-200">
											{item.name}
										</span>
										<span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
											{item.category}
										</span>
									</div>
									<span className="font-mono text-xs text-slate-300 tabular-nums font-semibold shrink-0">
										{item.level}%
									</span>
								</div>
								<p className="text-xs text-slate-400">{item.detail}</p>
								<div
									role="progressbar"
									aria-label={`Proficiência em ${item.name}`}
									aria-valuenow={item.level}
									aria-valuemin={0}
									aria-valuemax={100}
									className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800/80"
								>
									<div
										className={`h-full rounded-full ${item.color}`}
										style={{ width: `${item.level}%` }}
									/>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="mt-6 pt-4 border-t border-slate-800/80 landing-flex-bar text-xs text-slate-400 font-mono">
					<span>
						Core Stack: Node.js · React · Golang · Linux · DevOps · IA
					</span>
					<span className="text-emerald-400">
						Do código ao servidor em produção
					</span>
				</div>
			</article>
		</section>
	);
}
