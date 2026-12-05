import {
	ArrowRight,
	CheckCircle2,
	Code2,
	Cpu,
	Database,
	FileCode2,
	Layers,
	LayoutGrid,
	PenTool,
	Rocket,
	Search,
	ShieldCheck,
} from "lucide-react";

export interface LandingSolutionsProcessProps {
	onSelectProjectForQuote: (subject: string) => void;
}

const PROCESS_STEPS = [
	{
		step: "01",
		title: "Diagnóstico",
		description:
			"Entendimento rápido do seu negócio no WhatsApp para definir se a melhor rota é um projeto enxuto ou sistema sob medida.",
		icon: Search,
	},
	{
		step: "02",
		title: "Escopo & Proposta",
		description:
			"Definição clara das entregas, cronograma e proposta comercial transparente — sem letras miúdas ou taxas surpresa.",
		icon: FileCode2,
	},
	{
		step: "03",
		title: "UI & Arquitetura",
		description:
			"Desenho da experiência de uso no celular e no computador junto com a modelagem técnica do banco de dados.",
		icon: PenTool,
	},
	{
		step: "04",
		title: "Desenvolvimento",
		description:
			"Construção direta por mim em ciclos ágeis, com links de prévia para você acompanhar a evolução real.",
		icon: Code2,
	},
	{
		step: "05",
		title: "Testes & Qualidade",
		description:
			"Bateria de testes automatizados e validação em múltiplos dispositivos garantindo segurança e velocidade.",
		icon: ShieldCheck,
	},
	{
		step: "06",
		title: "Deploy & Entrega",
		description:
			"Sistema publicado no ar com domínio configurado, código 100% seu e suporte pós-entrega garantido.",
		icon: Rocket,
	},
] as const;

export default function LandingSolutionsProcess({
	onSelectProjectForQuote,
}: LandingSolutionsProcessProps) {
	return (
		<>
			{/* 05 / Engenharia de Sistemas Sob Medida, SaaS & MVPs */}
			<section
				id="solucoes"
				aria-labelledby="solucoes-heading"
				className="landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-10 shadow-lg scroll-mt-28 lg:scroll-mt-24"
			>
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
					<div>
						<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-pink-300 mb-2">
							05 / Engenharia Sob Medida
						</span>
						<h2
							id="solucoes-heading"
							className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5 mb-2"
						>
							<Cpu className="w-6 h-6 text-pink-400 shrink-0" />
							<span>Engenharia de Sistemas Sob Medida, SaaS & MVPs</span>
						</h2>
						<p className="text-slate-400 text-sm md:text-base max-w-2xl">
							Para startups e empresas com regras de negócio únicas que
							softwares de prateleira não atendem. Arquitetura escalável do zero
							à produção.
						</p>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
					<article className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col justify-between hover:border-indigo-500/50 transition-colors min-w-0">
						<div>
							<div className="w-10 h-10 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-4">
								<LayoutGrid className="w-5 h-5" />
							</div>
							<h3 className="text-lg font-bold text-slate-100 mb-2">
								Sistemas de Gestão, ERPs & Portais
							</h3>
							<p className="text-sm text-slate-400 leading-relaxed mb-4">
								Substitua planilhas desconectadas e múltiplas assinaturas por
								uma plataforma própria com níveis de acesso, relatórios
								financeiros e regras exatas da sua operação.
							</p>
							<ul className="space-y-2 text-xs sm:text-sm text-slate-300 mb-6">
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
									<span>Painéis administrativos rápidos e seguros</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
									<span>Integração com bancos, NF-e, assinatura digital</span>
								</li>
							</ul>
						</div>
						<button
							type="button"
							onClick={() =>
								onSelectProjectForQuote("Sistema de Gestão / ERP Sob Medida")
							}
							className="min-h-11 text-sm font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 cursor-pointer self-start"
						>
							<span>Orçar sistema sob medida</span>
							<ArrowRight className="w-4 h-4 shrink-0" />
						</button>
					</article>

					<article className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-colors min-w-0">
						<div>
							<div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4">
								<Rocket className="w-5 h-5" />
							</div>
							<h3 className="text-lg font-bold text-slate-100 mb-2">
								MVPs para Startups & Produtos SaaS
							</h3>
							<p className="text-sm text-slate-400 leading-relaxed mb-4">
								Tire sua startup do papel com uma base tecnológica pronta para
								receber clientes pagantes e investidores, com cobrança
								recorrente e multi-tenancy.
							</p>
							<ul className="space-y-2 text-xs sm:text-sm text-slate-300 mb-6">
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
									<span>Entregas semanais em ambiente de homologação</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
									<span>Repositório Git e infraestrutura 100% no seu nome</span>
								</li>
							</ul>
						</div>
						<button
							type="button"
							onClick={() =>
								onSelectProjectForQuote("MVP para Startup / Produto SaaS")
							}
							className="min-h-11 text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer self-start"
						>
							<span>Planejar meu MVP</span>
							<ArrowRight className="w-4 h-4 shrink-0" />
						</button>
					</article>

					<article className="md:col-span-2 lg:col-span-1 rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col justify-between hover:border-pink-500/50 transition-colors min-w-0">
						<div>
							<div className="w-10 h-10 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center mb-4">
								<Database className="w-5 h-5" />
							</div>
							<h3 className="text-lg font-bold text-slate-100 mb-2">
								Consultoria, Arquitetura & Refatoração
							</h3>
							<p className="text-sm text-slate-400 leading-relaxed mb-4">
								Seu sistema atual trava, está lento ou difícil de evoluir?
								Realizo diagnóstico de banco de dados, revisão de segurança e
								destravo gargalos técnicos.
							</p>
							<ul className="space-y-2 text-xs sm:text-sm text-slate-300 mb-6">
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
									<span>Otimização de queries, cache e infraestrutura</span>
								</li>
								<li className="flex items-start gap-2">
									<CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
									<span>Apoio técnico sênior para times em crescimento</span>
								</li>
							</ul>
						</div>
						<button
							type="button"
							onClick={() =>
								onSelectProjectForQuote("Consultoria & Arquitetura de Software")
							}
							className="min-h-11 text-sm font-semibold text-pink-400 hover:text-pink-300 inline-flex items-center gap-1.5 cursor-pointer self-start"
						>
							<span>Agendar diagnóstico técnico</span>
							<ArrowRight className="w-4 h-4 shrink-0" />
						</button>
					</article>
				</div>
			</section>

			{/* 06 / Meu Processo de Trabalho */}
			<section
				id="processo"
				aria-labelledby="processo-heading"
				className="landing-section-card rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 sm:p-7 md:p-10 shadow-lg scroll-mt-28 lg:scroll-mt-24"
			>
				<div className="mb-8">
					<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
						06 / Metodologia
					</span>
					<h2
						id="processo-heading"
						className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5"
					>
						<Layers className="w-6 h-6 text-indigo-400 shrink-0" />
						<span>Meu Processo de Trabalho</span>
					</h2>
				</div>

				<div className="relative">
					{/* Linha horizontal conectora em telas grandes */}
					<div className="hidden lg:block absolute top-7 left-12 right-12 h-px bg-indigo-500/30 z-0" />

					{/* Híbrido: cards horizontais (flex row) no mobile e grade 2/3/6 colunas acima de sm */}
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 relative z-10">
						{PROCESS_STEPS.map((item) => {
							const StepIcon = item.icon;
							return (
								<div
									key={item.step}
									className="flex flex-row sm:flex-col items-start sm:items-center text-left sm:text-center gap-4 sm:gap-0 rounded-xl border border-slate-800/70 bg-slate-900/40 p-4 sm:p-5 lg:border-0 lg:bg-transparent lg:p-0 group min-w-0"
								>
									<div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-950 border-2 border-indigo-500/50 group-hover:border-emerald-400 shadow-[0_0_20px_rgba(79,70,229,0.25)] flex items-center justify-center text-indigo-400 group-hover:text-emerald-400 transition-colors shrink-0 sm:mb-4">
										<StepIcon className="w-5 h-5" />
									</div>
									<div className="min-w-0">
										<span className="block text-xs font-mono font-bold text-indigo-400 mb-1 tabular-nums">
											{item.step}
										</span>
										<h3 className="text-base font-bold text-slate-100 mb-1.5 sm:mb-2">
											{item.title}
										</h3>
										<p className="text-xs text-slate-400 leading-relaxed">
											{item.description}
										</p>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>
		</>
	);
}
