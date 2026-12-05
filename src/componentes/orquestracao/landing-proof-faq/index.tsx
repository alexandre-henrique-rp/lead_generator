import {
	ArrowRight,
	ChevronLeft,
	ChevronRight,
	MessageSquare,
	Quote,
	ShieldCheck,
	Star,
} from "lucide-react";
import { getCycledIndex } from "#/lib/landing-portfolio";

export interface LandingProofFaqProps {
	activeTestimonial: number;
	onSelectTestimonial: (index: number) => void;
	openFaq: number | null;
	onToggleFaq: (index: number) => void;
	whatsappUrl: string;
}

const TESTIMONIALS = [
	{
		quote:
			"O Alexandre liderou toda a arquitetura do nosso ERP do zero. Hoje conectamos construtoras, correspondentes Caixa e certificadoras no Brasil inteiro com assinatura ICP-Brasil sem falhas de performance.",
		author: "Diretoria de Tecnologia",
		role: "SisNato Digital · ERP & Certificação",
		badge: "ERP em Produção",
	},
	{
		quote:
			"Colocamos a plataforma de telemedicina no ar com muita agilidade. O desenvolvimento do MVP com chamadas de vídeo funcionais foi o que nos permitiu validar a operação rapidamente com os médicos.",
		author: "Coordenação de Produto",
		role: "Oi Doutor Saúde Digital · HealthTech",
		badge: "MVP Validado",
	},
	{
		quote:
			"A senioridade em Web3 e arquitetura de transações on-chain foi um divisor de águas. Sem reuniões desnecessárias, direto ao ponto no código e nas entregas da nossa fintech.",
		author: "Operações & Estruturação",
		role: "GreenInvest Fintech · EcoCharge",
		badge: "Blockchain & Web3",
	},
] as const;

const FAQ_ITEMS = [
	{
		q: "Você atende tanto pequenos projetos rápidos quanto sistemas grandes?",
		a: "Sim! Tenho uma linha dedicada a pequenos projetos de entrega rápida (como cardápios digitais, sistemas de agendamento, catálogos, landing pages e bots de WhatsApp) pensada para comércios, clínicas e profissionais liberais, além da engenharia completa de sistemas sob medida, ERPs e MVPs para startups.",
	},
	{
		q: "Como funciona o orçamento de um projeto?",
		a: "O orçamento é feito sob medida para a sua necessidade real, sem custos inflados de agência. Você me chama no WhatsApp ou preenche o formulário no fim da página, conversamos rapidamente sobre o que você precisa e envio uma proposta clara com escopo e prazo definidos.",
	},
	{
		q: "Quem fica como dono do código-fonte e do sistema?",
		a: "Você. Ao contrário de plataformas alugadas onde você perde tudo se parar de pagar, 100% do código-fonte, banco de dados e domínio ficam no seu nome, sem amarras.",
	},
	{
		q: "Qual a vantagem de contratar um desenvolvedor independente em vez de uma agência?",
		a: "Em agências tradicionais seu investimento custeia vendedores, gerentes intermediários e estrutura física, enquanto o código muitas vezes é repassado para estagiários. Comigo você fala direto com o engenheiro sênior que projeta e programa cada linha do seu sistema.",
	},
	{
		q: "Existe garantia e suporte após a entrega?",
		a: "Com certeza. Todo projeto entregue conta com período de garantia técnica para ajustes e suporte próximo, além da possibilidade de evolução contínua sob demanda conforme seu negócio cresce.",
	},
] as const;

export default function LandingProofFaq({
	activeTestimonial,
	onSelectTestimonial,
	openFaq,
	onToggleFaq,
	whatsappUrl,
}: LandingProofFaqProps) {
	const totalTestimonials = TESTIMONIALS.length;
	const currentTestimonial = TESTIMONIALS[activeTestimonial] ?? TESTIMONIALS[0];

	return (
		<>
			{/* 07 / Bento Duplo: Prova Social + Em Números & Garantias */}
			<section
				id="depoimentos"
				aria-labelledby="depoimentos-heading"
				className="landing-bento-grid scroll-mt-28 lg:scroll-mt-24"
			>
				{/* Coluna Esquerda: O Que Dizem os Clientes */}
				<div className="lg:col-span-6 landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-8 shadow-lg flex flex-col justify-between">
					<div>
						<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
							07 / Prova Social
						</span>
						<h2
							id="depoimentos-heading"
							className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2.5 mb-6"
						>
							<Quote className="w-5 h-5 text-indigo-400 shrink-0" />
							<span>O Que Dizem os Clientes</span>
						</h2>

						<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
							<div className="landing-flex-bar mb-4">
								<div className="flex items-center gap-1 text-amber-400">
									<span className="sr-only">Avaliação 5 de 5 estrelas</span>
									<Star className="w-4 h-4 fill-current" />
									<Star className="w-4 h-4 fill-current" />
									<Star className="w-4 h-4 fill-current" />
									<Star className="w-4 h-4 fill-current" />
									<Star className="w-4 h-4 fill-current" />
								</div>
								<span className="text-xs font-mono text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 rounded-full">
									{currentTestimonial.badge}
								</span>
							</div>

							<blockquote className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
								"{currentTestimonial.quote}"
							</blockquote>

							<div className="flex items-center justify-between pt-4 border-t border-slate-800">
								<div>
									<div className="font-bold text-slate-100 text-sm">
										{currentTestimonial.author}
									</div>
									<div className="text-xs text-indigo-400 font-mono">
										{currentTestimonial.role}
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Controles de seleção de depoimento com alvos acessíveis de 44px */}
					<div className="flex items-center justify-between gap-3 mt-5">
						<div className="flex items-center gap-1.5">
							<button
								type="button"
								onClick={() =>
									onSelectTestimonial(
										getCycledIndex(activeTestimonial, -1, totalTestimonials),
									)
								}
								aria-label="Depoimento anterior"
								className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-indigo-500/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
							>
								<ChevronLeft className="w-4 h-4" />
							</button>
							<button
								type="button"
								onClick={() =>
									onSelectTestimonial(
										getCycledIndex(activeTestimonial, 1, totalTestimonials),
									)
								}
								aria-label="Próximo depoimento"
								className="w-11 h-11 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-indigo-500/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
							>
								<ChevronRight className="w-4 h-4" />
							</button>
						</div>

						<div className="flex items-center gap-1">
							{TESTIMONIALS.map((item, idx) => {
								const isCurrent = activeTestimonial === idx;
								return (
									<button
										key={item.role}
										type="button"
										onClick={() => onSelectTestimonial(idx)}
										aria-label={`Ver depoimento de ${item.role}`}
										aria-current={isCurrent ? "true" : undefined}
										className="min-w-11 min-h-11 inline-flex items-center justify-center cursor-pointer"
									>
										<span
											className={`h-2.5 rounded-full transition-all ${
												isCurrent
													? "w-7 bg-indigo-400"
													: "w-2.5 bg-slate-700 hover:bg-slate-500"
											}`}
										/>
									</button>
								);
							})}
						</div>

						<span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
							0{activeTestimonial + 1} / 0{totalTestimonials}
						</span>
					</div>
				</div>

				{/* Coluna Direita: Em Números & Garantias */}
				<div className="lg:col-span-6 landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-8 shadow-lg flex flex-col justify-between">
					<div>
						<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-emerald-300 mb-2">
							Garantias Reais
						</span>
						<h2 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2.5 mb-6">
							<ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
							<span>Em Números & Garantias</span>
						</h2>

						<div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3.5 mb-6">
							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center flex flex-col justify-center">
								<div className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-1 tabular-nums">
									8+
								</div>
								<div className="text-xs text-slate-400 leading-snug">
									Sistemas & MVPs no Ar
								</div>
							</div>

							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center flex flex-col justify-center">
								<div className="text-2xl md:text-3xl font-extrabold text-emerald-400 mb-1 tabular-nums">
									100%
								</div>
								<div className="text-xs text-slate-400 leading-snug">
									Código Proprietário
								</div>
							</div>

							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center flex flex-col justify-center">
								<div className="text-2xl md:text-3xl font-extrabold text-pink-400 mb-1 tabular-nums">
									5+
								</div>
								<div className="text-xs text-slate-400 leading-snug">
									Anos de Experiência
								</div>
							</div>

							<div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center flex flex-col justify-center">
								<div className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-1 tabular-nums">
									NDA
								</div>
								<div className="text-xs text-slate-400 leading-snug">
									Sigilo em Contrato
								</div>
							</div>
						</div>
					</div>

					<div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3.5 flex items-center justify-between gap-4">
						<div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
							<ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
							<span>
								Acordo de confidencialidade (NDA), entrega no seu repositório e
								garantia técnica pós-deploy.
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* 08 / Perguntas Frequentes */}
			<section
				id="faq"
				aria-labelledby="faq-heading"
				className="landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-10 shadow-lg scroll-mt-28 lg:scroll-mt-24"
			>
				<div className="mb-7">
					<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
						08 / Dúvidas Comuns
					</span>
					<h2
						id="faq-heading"
						className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5"
					>
						<MessageSquare className="w-6 h-6 text-indigo-400 shrink-0" />
						<span>Perguntas Frequentes</span>
					</h2>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
					{FAQ_ITEMS.map((item, index) => {
						const isOpen = openFaq === index;
						const panelId = `faq-panel-${index}`;
						return (
							<div
								key={item.q}
								className="border border-slate-800 rounded-xl bg-slate-900/40 overflow-hidden transition-colors hover:border-slate-700"
							>
								<button
									type="button"
									aria-expanded={isOpen}
									aria-controls={panelId}
									onClick={() => onToggleFaq(index)}
									className="w-full min-h-14 text-left p-4 sm:p-5 font-semibold text-slate-100 flex justify-between items-center gap-4 text-sm md:text-base cursor-pointer"
								>
									<span>{item.q}</span>
									<span className="text-indigo-400 text-lg font-mono shrink-0">
										{isOpen ? "−" : "+"}
									</span>
								</button>
								{isOpen && (
									<div
										id={panelId}
										className="px-4 sm:px-5 pb-4 sm:pb-5 text-slate-400 text-sm leading-relaxed border-t border-slate-800/80 pt-3.5"
									>
										{item.a}
									</div>
								)}
							</div>
						);
					})}

					{/* 6º card discreto fechando a grade 2x3 no desktop */}
					<div className="border border-indigo-500/30 rounded-xl bg-indigo-950/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
						<div className="min-w-0">
							<p className="text-sm font-semibold text-slate-100 mb-1">
								Ficou com alguma dúvida específica?
							</p>
							<p className="text-xs text-slate-400 leading-relaxed">
								Me chame direto no WhatsApp para alinhar escopo e prazo sem
								compromisso.
							</p>
						</div>
						<a
							href={whatsappUrl}
							target="_blank"
							rel="noreferrer"
							className="min-h-11 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
						>
							<span>Tirar dúvida</span>
							<ArrowRight className="w-3.5 h-3.5 shrink-0" />
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
