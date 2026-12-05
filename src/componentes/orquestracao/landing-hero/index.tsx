import {
	ArrowRight,
	Briefcase,
	Layers,
	Mail,
	MessageSquare,
	Star,
} from "lucide-react";

export interface LandingHeroProps {
	whatsappUrl: string;
}

export default function LandingHero({ whatsappUrl }: LandingHeroProps) {
	return (
		<section
			id="topo"
			aria-labelledby="hero-heading"
			className="pt-6 sm:pt-10 lg:pt-14 pb-2 scroll-mt-28 lg:scroll-mt-24"
		>
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
				{/* Coluna Esquerda: Posicionamento, CTAs e Redes */}
				<div className="lg:col-span-6 flex flex-col items-start text-left min-w-0">
					<div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full border border-indigo-500/30 bg-slate-900/90 text-xs font-mono text-slate-300 shadow-sm max-w-full">
						<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
						<span className="text-indigo-300 font-semibold">01 ·</span>
						<span>
							Desenvolvedor Independente · Pequenos Projetos & Sistemas
						</span>
					</div>

					<h1
						id="hero-heading"
						className="landing-hero-title font-extrabold tracking-tight text-slate-100 mb-5"
					>
						Eu construo{" "}
						<span className="block text-indigo-400">soluções digitais</span> que
						vendem e escalam.
					</h1>

					<p className="text-base sm:text-lg text-slate-300 max-w-xl mb-7 leading-relaxed">
						Sou{" "}
						<strong className="text-slate-100 font-semibold">
							Alexandre Henrique
						</strong>
						, engenheiro de software full-stack à frente da{" "}
						<strong className="text-slate-100 font-semibold">
							King Dev Tec
						</strong>
						. Desenvolvo desde pequenos projetos comerciais de entrega rápida
						até plataformas SaaS, ERPs e MVPs completos — direto com quem
						escreve o código.
					</p>

					{/* CTAs em Grid mobile (100% largura e toque confortável) e Flex no desktop */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-3.5 mb-7 w-full sm:w-auto">
						<a
							href="#pequenos-projetos"
							className="w-full sm:w-auto min-h-12 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-[0_10px_25px_-5px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center gap-2.5 text-sm"
						>
							<span>Ver Projetos & Soluções</span>
							<ArrowRight className="w-4 h-4 shrink-0" />
						</a>

						<a
							href={whatsappUrl}
							target="_blank"
							rel="noreferrer"
							className="w-full sm:w-auto min-h-12 px-6 py-3 bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl border border-slate-700 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2.5 text-sm"
						>
							<span>Vamos Conversar</span>
							<MessageSquare className="w-4 h-4 text-indigo-400 shrink-0" />
						</a>
					</div>

					{/* Botões sociais quadrados com área de toque 44x44px */}
					<div className="flex flex-wrap items-center gap-3">
						<a
							href="https://github.com/alexandre-henrique-rp"
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub de Alexandre Henrique"
							className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-indigo-500/50 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-slate-100 transition-colors"
						>
							<span className="sr-only">GitHub de Alexandre Henrique</span>
							<svg
								className="w-4 h-4 fill-current"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path
									fillRule="evenodd"
									d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
									clipRule="evenodd"
								/>
							</svg>
						</a>
						<a
							href="https://www.linkedin.com/in/dev-alexandre-henrique"
							target="_blank"
							rel="noreferrer"
							aria-label="LinkedIn de Alexandre Henrique"
							className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-indigo-500/50 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-slate-100 transition-colors"
						>
							<span className="sr-only">LinkedIn de Alexandre Henrique</span>
							<svg
								className="w-4 h-4 fill-current"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path
									fillRule="evenodd"
									d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
									clipRule="evenodd"
								/>
							</svg>
						</a>
						<a
							href={whatsappUrl}
							target="_blank"
							rel="noreferrer"
							aria-label="Chamar no WhatsApp"
							className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-emerald-500/50 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 transition-colors"
						>
							<MessageSquare className="w-4 h-4" />
						</a>
						<a
							href="mailto:contato@kingdevtec.com"
							aria-label="Enviar e-mail para contato@kingdevtec.com"
							className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-pink-500/50 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-pink-400 transition-colors"
						>
							<Mail className="w-4 h-4" />
						</a>
					</div>
				</div>

				{/* Coluna Direita: Sub-grid estruturado (retrato fluido + cards de métricas sem colisão) */}
				<div className="lg:col-span-6 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_11.25rem] gap-5 items-center min-w-0">
					{/* Retrato com Halo Luminoso Fluido + Card de Código */}
					<div className="relative flex flex-col items-center justify-center pt-2 min-w-0">
						{/* Halos circulares fluidos seguros até 320px */}
						<div className="absolute top-2 w-[min(290px,78vw)] sm:w-[370px] aspect-square rounded-full bg-indigo-950/50 border border-indigo-500/30 shadow-[0_0_90px_rgba(79,70,229,0.35)] pointer-events-none" />
						<div className="absolute top-0 w-[min(324px,86vw)] sm:w-[415px] aspect-square rounded-full border border-pink-500/15 pointer-events-none" />

						{/* Imagem principal do Alexandre com prioridade máxima de LCP */}
						<div className="relative z-10 flex flex-col items-center w-full">
							<img
								src="/alexandre-hero.webp"
								alt="Alexandre Henrique — Desenvolvedor Full-Stack e Fundador da King Dev Tec"
								width={620}
								height={868}
								fetchPriority="high"
								className="w-[min(250px,68vw)] sm:w-[320px] md:w-[340px] h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] select-none"
							/>

							{/* Card flutuante na base do retrato: Clean Code / Soluções Escaláveis */}
							<div className="-mt-10 sm:-mt-12 relative z-20 w-full max-w-[330px] rounded-xl border border-indigo-500/40 bg-slate-950/95 backdrop-blur-md px-4 sm:px-5 py-3.5 sm:py-4 shadow-xl flex items-center gap-3.5">
								<div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 font-mono font-bold text-base sm:text-lg">
									{"</>"}
								</div>
								<div className="text-xs sm:text-sm space-y-1 text-slate-200 font-medium min-w-0">
									<div className="flex items-center gap-2">
										<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
										<span>Código Limpo & 100% Seu</span>
									</div>
									<div className="flex items-center gap-2 text-slate-300">
										<span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
										<span>Pequenos Projetos & MVPs</span>
									</div>
									<div className="flex items-center gap-2 text-slate-400">
										<span className="w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" />
										<span>Sem Burocracia de Agência</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* 3 Cards de Indicadores: 3 colunas no mobile/tablet e coluna lateral no desktop xl */}
					<div className="grid grid-cols-3 xl:grid-cols-1 gap-2.5 sm:gap-3.5 w-full min-w-0">
						<div className="rounded-xl border border-slate-800 bg-slate-950/90 backdrop-blur-md p-3 sm:p-4 shadow-lg hover:border-indigo-500/50 transition-colors flex flex-col justify-between min-w-0">
							<div className="flex items-center justify-between gap-1 mb-1">
								<span className="text-lg sm:text-2xl font-extrabold text-slate-100 tabular-nums">
									8+
								</span>
								<Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400 shrink-0" />
							</div>
							<p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
								Sistemas & MVPs em Produção
							</p>
						</div>

						<div className="rounded-xl border border-slate-800 bg-slate-950/90 backdrop-blur-md p-3 sm:p-4 shadow-lg hover:border-pink-500/50 transition-colors flex flex-col justify-between min-w-0">
							<div className="flex items-center justify-between gap-1 mb-1">
								<span className="text-lg sm:text-2xl font-extrabold text-slate-100 tabular-nums">
									5
								</span>
								<Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400 shrink-0" />
							</div>
							<p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
								Linhas de Projetos Rápidos
							</p>
						</div>

						<div className="rounded-xl border border-slate-800 bg-slate-950/90 backdrop-blur-md p-3 sm:p-4 shadow-lg hover:border-emerald-500/50 transition-colors flex flex-col justify-between min-w-0">
							<div className="flex items-center justify-between gap-1 mb-1">
								<span className="text-lg sm:text-2xl font-extrabold text-emerald-400 tabular-nums">
									100%
								</span>
								<Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
							</div>
							<p className="text-[11px] sm:text-xs text-slate-400 leading-snug">
								Código Proprietário Seu
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
