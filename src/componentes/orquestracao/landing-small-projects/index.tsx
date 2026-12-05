import {
	ArrowRight,
	ArrowUpRight,
	Bot,
	CalendarCheck,
	CheckCircle2,
	Globe,
	ShoppingBag,
	Sparkles,
	UtensilsCrossed,
	Zap,
} from "lucide-react";
import {
	buildProjectWhatsappUrl,
	SMALL_PROJECT_OFFERS,
} from "#/lib/landing-portfolio";

export interface LandingSmallProjectsProps {
	whatsappUrl: string;
	onSelectProjectForQuote: (subject: string) => void;
}

function getOfferIcon(id: string) {
	switch (id) {
		case "cardapio-digital":
			return UtensilsCrossed;
		case "agendamento-online":
			return CalendarCheck;
		case "landing-page":
			return Globe;
		case "catalogo-vitrine":
			return ShoppingBag;
		case "bot-whatsapp":
			return Bot;
		default:
			return Sparkles;
	}
}

export default function LandingSmallProjects({
	whatsappUrl,
	onSelectProjectForQuote,
}: LandingSmallProjectsProps) {
	return (
		<section
			id="pequenos-projetos"
			aria-labelledby="pequenos-projetos-heading"
			className="landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-10 shadow-lg scroll-mt-28 lg:scroll-mt-24"
		>
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
				<div>
					<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-emerald-300 mb-2">
						03 / Entregas Rápidas
					</span>
					<h2
						id="pequenos-projetos-heading"
						className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5 mb-2"
					>
						<Zap className="w-6 h-6 text-emerald-400 shrink-0" />
						<span>Pequenos Projetos & Entregas Rápidas</span>
					</h2>
					<p className="text-slate-400 text-sm md:text-base max-w-2xl">
						Precisa de uma solução prática para vender, agendar ou atender
						melhor sem esperar meses? Projetos enxutos com código seu e
						implantação rápida.
					</p>
				</div>

				<a
					href={whatsappUrl}
					target="_blank"
					rel="noreferrer"
					className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
				>
					<span>Consultar prazo no WhatsApp</span>
					<ArrowRight className="w-4 h-4 shrink-0" />
				</a>
			</div>

			{/* 6 cards: fecha exatamente 1x6 no mobile, 2x3 no tablet e 3x2 no desktop */}
			<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
				{SMALL_PROJECT_OFFERS.map((offer) => {
					const IconComponent = getOfferIcon(offer.id);
					const borderAccent =
						offer.accent === "emerald"
							? "hover:border-emerald-500/50"
							: offer.accent === "pink"
								? "hover:border-pink-500/50"
								: "hover:border-indigo-500/50";
					const badgeStyle =
						offer.accent === "emerald"
							? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
							: offer.accent === "pink"
								? "bg-pink-500/15 text-pink-300 border-pink-500/30"
								: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30";
					const iconBoxStyle =
						offer.accent === "emerald"
							? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
							: offer.accent === "pink"
								? "bg-pink-500/15 text-pink-400 border-pink-500/30"
								: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30";

					return (
						<article
							key={offer.id}
							className={`rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-xl min-w-0 ${borderAccent}`}
						>
							<div>
								<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
									<div
										className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${iconBoxStyle}`}
									>
										<IconComponent className="w-5 h-5" />
									</div>
									<span
										className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${badgeStyle}`}
									>
										{offer.deliveryBadge}
									</span>
								</div>

								<h3 className="text-lg font-bold text-slate-100 mb-1">
									{offer.title}
								</h3>
								<p className="text-xs font-mono text-indigo-300 mb-3">
									Ideal para: {offer.idealFor}
								</p>
								<p className="text-sm text-slate-400 leading-relaxed mb-5">
									{offer.description}
								</p>

								<ul className="space-y-2 mb-6 text-xs sm:text-sm text-slate-300">
									{offer.features.map((feat) => (
										<li key={feat} className="flex items-start gap-2">
											<CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
											<span>{feat}</span>
										</li>
									))}
								</ul>
							</div>

							<div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
								<button
									type="button"
									onClick={() => onSelectProjectForQuote(offer.whatsappSubject)}
									className="min-h-11 text-left text-xs sm:text-sm font-semibold text-slate-200 hover:text-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
								>
									<span>Pedir orçamento deste projeto</span>
									<ArrowRight className="w-4 h-4 shrink-0" />
								</button>

								<a
									href={buildProjectWhatsappUrl({
										tipoProjeto: offer.whatsappSubject,
									})}
									target="_blank"
									rel="noreferrer"
									aria-label={`Pedir orçamento de ${offer.title} no WhatsApp`}
									className="w-11 h-11 rounded-lg border border-slate-700 bg-slate-900 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 text-slate-300 flex items-center justify-center transition-colors shrink-0"
								>
									<ArrowUpRight className="w-4 h-4" />
								</a>
							</div>
						</article>
					);
				})}

				{/* Card extra para demandas rápidas personalizadas */}
				<article className="rounded-xl border border-indigo-500/30 bg-slate-900/80 p-5 sm:p-6 flex flex-col justify-between min-w-0">
					<div>
						<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
							<div className="w-10 h-10 rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
								<Sparkles className="w-5 h-5" />
							</div>
							<span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
								Sob Demanda
							</span>
						</div>

						<h3 className="text-lg font-bold text-slate-100 mb-2">
							Precisa de Outro Pequeno Projeto ou Integração?
						</h3>
						<p className="text-sm text-slate-400 leading-relaxed mb-5">
							Desenvolvo calculadoras de orçamento, painéis internos,
							integrações com APIs (Asaas, Mercado Pago, ERPs) e ferramentas
							específicas para destravar sua rotina.
						</p>

						<ul className="space-y-2 mb-6 text-xs sm:text-sm text-slate-300">
							<li className="flex items-start gap-2">
								<CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
								<span>Integrações de pagamento e emissão de cobrança</span>
							</li>
							<li className="flex items-start gap-2">
								<CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
								<span>Dashboards e automação de planilhas operacionais</span>
							</li>
							<li className="flex items-start gap-2">
								<CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
								<span>
									Escopo fechado e entrega rápida direto no seu domínio
								</span>
							</li>
						</ul>
					</div>

					<button
						type="button"
						onClick={() =>
							onSelectProjectForQuote("Pequeno Projeto / Integração Sob Medida")
						}
						className="w-full min-h-11 py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
					>
						<span>Descrever Minha Ideia</span>
						<ArrowRight className="w-4 h-4 shrink-0" />
					</button>
				</article>
			</div>
		</section>
	);
}
