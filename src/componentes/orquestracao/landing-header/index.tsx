import { Link } from "@tanstack/react-router";
import { Menu, Sparkles, Terminal, X } from "lucide-react";
import { useEffect } from "react";
import { LANDING_PAGE_SEQUENCE } from "#/lib/landing-portfolio";

export interface LandingHeaderProps {
	activeSectionId: string;
	mobileMenuOpen: boolean;
	onToggleMobileMenu: () => void;
	onCloseMobileMenu: () => void;
}

export default function LandingHeader({
	activeSectionId,
	mobileMenuOpen,
	onToggleMobileMenu,
	onCloseMobileMenu,
}: LandingHeaderProps) {
	const desktopLinks = LANDING_PAGE_SEQUENCE.filter(
		(section) => section.showInDesktopNav,
	);

	// Fecha o menu mobile ao pressionar Escape para manter acessibilidade via teclado
	useEffect(() => {
		if (!mobileMenuOpen) {
			return;
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onCloseMobileMenu();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [mobileMenuOpen, onCloseMobileMenu]);

	return (
		<header className="sticky top-0 z-30 border-b border-slate-800/80 bg-black/90 backdrop-blur-xl">
			<nav
				aria-label="Navegação principal"
				className="flex items-center justify-between px-4 sm:px-6 md:px-8 min-h-16 md:min-h-20 max-w-7xl mx-auto gap-2 sm:gap-4"
			>
				<Link
					to="/"
					className="flex items-center shrink-0 transition-opacity hover:opacity-90 landing-touch-target"
				>
					<img
						src="/Logo_KingDevTec_04.png"
						alt="King Dev Tec"
						width={150}
						height={38}
						className="h-7 sm:h-8 md:h-9 w-auto object-contain"
					/>
				</Link>

				{/* Links centralizados com indicador dinâmico da seção ativa */}
				<div className="hidden lg:flex items-center gap-1 rounded-full border border-slate-800/90 bg-slate-950/90 px-3 py-1.5 shadow-lg">
					{desktopLinks.map((section) => {
						const isActive = activeSectionId === section.id;
						return (
							<a
								key={section.id}
								href={`#${section.id}`}
								aria-current={isActive ? "location" : undefined}
								className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-colors ${
									isActive
										? "text-white bg-indigo-600/25 border border-indigo-500/45 shadow-[0_0_15px_rgba(79,70,229,0.25)]"
										: "text-slate-400 border border-transparent hover:text-slate-100 hover:bg-slate-900/80"
								}`}
							>
								{section.label}
							</a>
						);
					})}
				</div>

				{/* Ações à direita + botão do menu mobile */}
				<div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
					<a
						href="#contato"
						className="min-h-10 sm:min-h-11 text-xs md:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3.5 sm:px-4 py-2 rounded-xl shadow-[0_0_20px_-4px_rgba(79,70,229,0.65)] transition-all inline-flex items-center gap-2"
					>
						<Sparkles className="w-4 h-4 text-indigo-200 shrink-0" />
						<span className="sm:hidden">Orçamento</span>
						<span className="hidden sm:inline">Solicitar Orçamento</span>
					</a>

					<Link
						to="/login"
						aria-label="Central Administrativa"
						className="hidden sm:inline-flex items-center gap-1.5 min-h-11 text-xs font-mono text-slate-400 hover:text-slate-200 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/70 hover:border-indigo-500/40 transition-colors"
					>
						<Terminal className="w-3.5 h-3.5 text-indigo-400" />
						<span>Admin</span>
					</Link>

					<button
						type="button"
						onClick={onToggleMobileMenu}
						aria-label={
							mobileMenuOpen
								? "Fechar menu de navegação"
								: "Abrir menu de navegação"
						}
						aria-expanded={mobileMenuOpen}
						className="lg:hidden w-11 h-11 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 hover:border-indigo-500/40 flex items-center justify-center transition-colors cursor-pointer"
					>
						{mobileMenuOpen ? (
							<X className="w-5 h-5" />
						) : (
							<Menu className="w-5 h-5" />
						)}
					</button>
				</div>
			</nav>

			{/* Trilha rápida da sequência 01..09 para navegação com polegar no mobile */}
			<nav
				aria-label="Sequência rápida das seções"
				className="lg:hidden border-t border-slate-800/60 bg-slate-950/85 px-4 sm:px-6 py-2"
			>
				<div className="landing-scroll-strip">
					{LANDING_PAGE_SEQUENCE.map((section) => {
						const isActive = activeSectionId === section.id;
						return (
							<a
								key={section.id}
								href={`#${section.id}`}
								aria-current={isActive ? "location" : undefined}
								className={`min-h-9 px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
									isActive
										? "bg-indigo-600/25 border-indigo-500/50 text-white"
										: "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-100"
								}`}
							>
								<span className="font-mono text-[10px] text-indigo-300 tabular-nums">
									{section.step}
								</span>
								<span>{section.shortLabel}</span>
							</a>
						);
					})}
				</div>
			</nav>

			{/* Menu Mobile Dropdown em Grid 2 colunas */}
			{mobileMenuOpen && (
				<div className="lg:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-xl px-4 sm:px-6 py-4 space-y-3">
					<div className="grid grid-cols-2 gap-2">
						{LANDING_PAGE_SEQUENCE.map((section) => {
							const isActive = activeSectionId === section.id;
							return (
								<a
									key={section.id}
									href={`#${section.id}`}
									onClick={onCloseMobileMenu}
									className={`min-h-11 px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors ${
										isActive
											? "border-indigo-500/50 bg-indigo-600/20 text-white"
											: "border-slate-800/80 bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
									}`}
								>
									<span className="font-mono text-[11px] text-indigo-400 tabular-nums shrink-0">
										{section.step}
									</span>
									<span className="truncate">{section.label}</span>
								</a>
							);
						})}
					</div>

					<div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
						<Link
							to="/login"
							onClick={onCloseMobileMenu}
							className="inline-flex items-center gap-2 min-h-11 px-2 text-xs font-mono text-slate-400 hover:text-slate-200"
						>
							<Terminal className="w-3.5 h-3.5 text-indigo-400" />
							<span>Acessar Central Administrativa</span>
						</Link>
					</div>
				</div>
			)}
		</header>
	);
}
