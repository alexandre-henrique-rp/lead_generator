import {
	ArrowRight,
	ArrowUp,
	Clock,
	Mail,
	MapPin,
	MessageSquare,
	Send,
} from "lucide-react";
import type { FormEvent } from "react";
import { buildQuoteSelectOptions } from "#/lib/landing-portfolio";

export interface LandingContactFooterProps {
	whatsappUrl: string;
	nome: string;
	contato: string;
	tipoProjeto: string;
	mensagem: string;
	onChangeNome: (value: string) => void;
	onChangeContato: (value: string) => void;
	onChangeTipoProjeto: (value: string) => void;
	onChangeMensagem: (value: string) => void;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function LandingContactFooter({
	whatsappUrl,
	nome,
	contato,
	tipoProjeto,
	mensagem,
	onChangeNome,
	onChangeContato,
	onChangeTipoProjeto,
	onChangeMensagem,
	onSubmit,
}: LandingContactFooterProps) {
	const selectOptions = buildQuoteSelectOptions(tipoProjeto);

	return (
		<>
			{/* 09 / CTA Section & Contact (dentro de main via parent wrapper ou seção final) */}
			<section
				id="contato"
				aria-labelledby="contato-heading"
				className="landing-section-card rounded-2xl border border-indigo-500/40 bg-slate-950/90 p-5 sm:p-7 md:p-10 shadow-[0_20px_50px_-15px_rgba(79,70,229,0.3)] relative overflow-hidden scroll-mt-28 lg:scroll-mt-24"
			>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
					{/* Coluna 1: Chamada Direta */}
					<div className="md:col-span-1 lg:col-span-4 flex flex-col justify-between gap-5">
						<div>
							<span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 mb-2">
								09 / Próximo Passo
							</span>
							<h2
								id="contato-heading"
								className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2.5 mb-3"
							>
								<Send className="w-6 h-6 text-indigo-400 shrink-0" />
								<span>Vamos Construir Seu Projeto</span>
							</h2>
							<p className="text-slate-300 text-sm md:text-base leading-relaxed">
								Tem uma ideia de sistema ou precisa de um pequeno projeto rápido
								rodando na sua empresa? Me envie uma mensagem e receba um
								direcionamento técnico honesto.
							</p>
						</div>

						<div className="space-y-3">
							<a
								href={whatsappUrl}
								target="_blank"
								rel="noreferrer"
								className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-[0_10px_25px_-5px_rgba(16,185,129,0.5)] transition-all text-sm"
							>
								<MessageSquare className="w-4 h-4 shrink-0" />
								<span>Chamar Direto no WhatsApp</span>
								<ArrowRight className="w-4 h-4 shrink-0" />
							</a>
							<p className="text-xs font-mono text-slate-400">
								Resposta rápida em horário comercial · Orçamento sem compromisso
							</p>
						</div>
					</div>

					{/* Coluna 2: Informações de Contato & Disponibilidade */}
					<div className="md:col-span-1 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 border-y border-slate-800/80 py-5 md:border-y-0 md:py-0 lg:border-x lg:px-6">
						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0">
								<Mail className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">E-mail</div>
								<a
									href="mailto:contato@kingdevtec.com"
									className="text-sm font-medium text-slate-200 hover:text-indigo-400 transition-colors break-all"
								>
									contato@kingdevtec.com
								</a>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
								<MessageSquare className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">WhatsApp Direto</div>
								<a
									href={whatsappUrl}
									target="_blank"
									rel="noreferrer"
									className="text-sm font-medium text-slate-200 hover:text-emerald-400 transition-colors"
								>
									+55 (16) 99602-9107
								</a>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0">
								<MapPin className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">Base de Operação</div>
								<div className="text-sm font-medium text-slate-200">
									São Paulo, Brasil (100% Remoto)
								</div>
							</div>
						</div>

						<div className="flex items-start gap-3 min-w-0">
							<div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
								<Clock className="w-4 h-4" />
							</div>
							<div className="min-w-0">
								<div className="text-xs text-slate-400">Status da Agenda</div>
								<div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
									<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
									<span>Disponível para novos projetos</span>
								</div>
							</div>
						</div>
					</div>

					{/* Coluna 3: Formulário Interativo que Monta o Orçamento no WhatsApp */}
					<form
						onSubmit={onSubmit}
						className="md:col-span-2 lg:col-span-5 flex flex-col gap-3.5 min-w-0"
					>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
							<div>
								<label
									htmlFor="contato-nome"
									className="block text-xs font-medium text-slate-400 mb-1"
								>
									Seu Nome
								</label>
								<input
									id="contato-nome"
									type="text"
									value={nome}
									onChange={(e) => onChangeNome(e.target.value)}
									placeholder="Ex.: João Martins"
									className="w-full min-h-11 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-base sm:text-sm text-slate-200 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none"
								/>
							</div>

							<div>
								<label
									htmlFor="contato-empresa"
									className="block text-xs font-medium text-slate-400 mb-1"
								>
									Empresa ou Seu WhatsApp
								</label>
								<input
									id="contato-empresa"
									type="text"
									value={contato}
									onChange={(e) => onChangeContato(e.target.value)}
									placeholder="Ex.: Clínica Vida / (11) 99999-9999"
									className="w-full min-h-11 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-base sm:text-sm text-slate-200 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none"
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="contato-tipo"
								className="block text-xs font-medium text-slate-400 mb-1"
							>
								O que você deseja construir?
							</label>
							<select
								id="contato-tipo"
								value={tipoProjeto}
								onChange={(e) => onChangeTipoProjeto(e.target.value)}
								className="w-full min-h-11 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-base sm:text-sm text-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none"
							>
								{selectOptions.map((option) => (
									<option key={option} value={option}>
										{option}
									</option>
								))}
							</select>
						</div>

						<div>
							<label
								htmlFor="contato-mensagem"
								className="block text-xs font-medium text-slate-400 mb-1"
							>
								Resumo da sua necessidade
							</label>
							<textarea
								id="contato-mensagem"
								rows={3}
								value={mensagem}
								onChange={(e) => onChangeMensagem(e.target.value)}
								placeholder="Conte rapidamente como funciona seu negócio hoje e o que gostaria de lançar ou automatizar..."
								className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-base sm:text-sm text-slate-200 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none resize-none"
							/>
						</div>

						<button
							type="submit"
							className="w-full min-h-12 py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-[0_10px_25px_-5px_rgba(79,70,229,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer"
						>
							<span>Enviar Mensagem no WhatsApp</span>
							<Send className="w-4 h-4 shrink-0" />
						</button>
					</form>
				</div>
			</section>
		</>
	);
}

export function LandingFooter() {
	return (
		<footer className="relative z-10 pt-10 px-4 sm:px-6 md:px-8 border-t border-slate-800/80 bg-black landing-footer-safe">
			<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center justify-items-center md:justify-items-stretch gap-5">
				<div className="flex items-center">
					<img
						src="/Logo_KingDevTec_04.png"
						alt="King Dev Tec"
						loading="lazy"
						width={140}
						height={34}
						className="h-8 w-auto object-contain"
					/>
				</div>

				<div className="text-slate-400 text-xs font-mono text-center">
					© {new Date().getFullYear()} King Dev Tec — Engenharia de Software
					Independente. Todos os direitos reservados.
				</div>

				<div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
					<a
						href="#topo"
						className="min-h-9 inline-flex items-center hover:text-slate-200 transition-colors"
					>
						Início
					</a>
					<a
						href="#sobre"
						className="min-h-9 inline-flex items-center hover:text-slate-200 transition-colors"
					>
						Sobre
					</a>
					<a
						href="#pequenos-projetos"
						className="min-h-9 inline-flex items-center hover:text-slate-200 transition-colors"
					>
						Pequenos Projetos
					</a>
					<a
						href="#portfolio"
						className="min-h-9 inline-flex items-center hover:text-slate-200 transition-colors"
					>
						Portfólio
					</a>
					<a
						href="#contato"
						className="min-h-9 inline-flex items-center hover:text-slate-200 transition-colors"
					>
						Contato
					</a>
					<a
						href="#topo"
						aria-label="Voltar ao topo da página"
						className="w-11 h-11 rounded-full border border-slate-800 bg-slate-900 hover:border-indigo-500/50 hover:text-indigo-400 flex items-center justify-center text-slate-300 transition-colors"
					>
						<ArrowUp className="w-4 h-4" />
					</a>
				</div>
			</div>
		</footer>
	);
}

export function LandingFloatingWhatsapp({
	whatsappUrl,
}: {
	whatsappUrl: string;
}) {
	return (
		<div className="fixed z-50 flex items-center group landing-fab-safe">
			<a
				href={whatsappUrl}
				target="_blank"
				rel="noreferrer"
				aria-label="Falar com Alexandre no WhatsApp"
				className="relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-full shadow-[0_10px_25px_rgba(16,185,129,0.5)] transition-transform hover:scale-105 active:scale-95"
			>
				<span className="absolute -top-1 -right-1 flex h-4 w-4">
					<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
					<span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400" />
				</span>
				<MessageSquare className="w-6 h-6 fill-current" />
			</a>
			<div className="hidden group-hover:block absolute right-16 bg-slate-900 border border-emerald-500/30 text-slate-200 text-xs font-medium px-3.5 py-2 rounded-lg whitespace-nowrap shadow-xl">
				Falar com Alexandre no WhatsApp (Online)
			</div>
		</div>
	);
}
