import { Link, useRouterState } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useState } from "react";
import {
	filterSidebarNavItems,
	isSidebarRouteActive,
	SIDEBAR_NAV_ITEMS,
} from "./utils";

export interface SidebarProps {
	id?: string;
	isOpen?: boolean;
	onClose?: () => void;
}

export default function Sidebar({
	id = "app-sidebar-drawer",
	isOpen = false,
	onClose,
}: SidebarProps) {
	const router = useRouterState();
	const currentPath = router.location.pathname;
	const [quickSearch, setQuickSearch] = useState("");
	const filteredItems = filterSidebarNavItems(SIDEBAR_NAV_ITEMS, quickSearch);

	return (
		<aside
			id={id}
			aria-label="Menu lateral de navegação"
			className={`fixed inset-y-0 left-0 z-50 w-[min(18rem,85vw)] max-w-xs h-dvh bg-slate-950 border-r border-slate-900 flex flex-col pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:z-30 lg:w-64 lg:h-dvh lg:translate-x-0 lg:visible lg:pointer-events-auto lg:shadow-none ${
				isOpen
					? "translate-x-0 visible pointer-events-auto shadow-2xl"
					: "-translate-x-full invisible pointer-events-none"
			}`}
		>
			{/* Brand Header idêntico ao Penpot */}
			<div className="p-4 border-b border-slate-900 flex items-center justify-between gap-2">
				<Link
					to="/leads/funil"
					onClick={onClose}
					className="flex items-center gap-3 min-w-0"
				>
					<div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md shrink-0">
						K
					</div>
					<div className="flex flex-col min-w-0">
						<span className="font-black text-sm text-white tracking-wider">
							KING OPS
						</span>
						<span className="text-[10px] text-slate-400 font-mono tracking-tight truncate">
							v2.4 · COMERCIAL &amp; EXECUÇÃO
						</span>
					</div>
				</Link>
				{onClose && (
					<button
						type="button"
						onClick={onClose}
						className="lg:hidden w-11 h-11 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900/80 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
						aria-label="Fechar menu de navegação"
					>
						<X className="w-5 h-5" />
					</button>
				)}
			</div>

			{/* Caixa de Busca Rápida na Sidebar */}
			<div className="px-3 pt-3 pb-1">
				<div className="relative">
					<span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-500 pointer-events-none">
						<Search className="w-3.5 h-3.5" aria-hidden="true" />
					</span>
					<input
						type="text"
						aria-label="Filtrar menu lateral"
						placeholder="Buscar módulo ou atalho..."
						value={quickSearch}
						onChange={(e) => setQuickSearch(e.target.value)}
						className="w-full min-h-10 pl-8 pr-10 py-1.5 text-base sm:text-xs rounded-lg bg-slate-900/80 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
					/>
					<span className="hidden sm:inline-block absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500 pointer-events-none">
						⌘K
					</span>
				</div>
			</div>

			{/* Nav Menu */}
			<nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overscroll-contain">
				{filteredItems.length === 0 ? (
					<div className="px-3 py-4 text-xs text-slate-400 text-center rounded-xl border border-slate-900 bg-slate-900/40">
						Nenhum módulo encontrado para "{quickSearch}".
					</div>
				) : (
					filteredItems.map((item) => {
						const isActive = isSidebarRouteActive(item.to, currentPath);

						return (
							<Link
								key={item.to}
								to={item.to}
								onClick={onClose}
								className={`flex items-center justify-between gap-2 min-h-11 lg:min-h-9 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
									isActive
										? "bg-indigo-600 text-white shadow-sm"
										: "text-slate-400 hover:text-slate-100 hover:bg-slate-900/70"
								}`}
							>
								<div className="flex items-center gap-2.5 min-w-0">
									<span className="text-sm shrink-0" aria-hidden="true">
										{item.icon}
									</span>
									<span className="truncate">{item.label}</span>
								</div>
								{item.badge && (
									<span
										className={`text-[10px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
											isActive
												? "bg-indigo-950/80 text-white border-indigo-400/40"
												: item.badgeColor
										}`}
									>
										{item.badge}
									</span>
								)}
							</Link>
						);
					})
				)}
			</nav>

			{/* Card: Integrações Ativas idêntico ao Penpot */}
			<div className="px-3 pb-2">
				<div className="p-3 rounded-xl bg-slate-900/60 border border-slate-900 space-y-1">
					<div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400">
						<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
						<span>Integrações Ativas</span>
					</div>
					<p className="text-[10px] font-mono text-slate-400 leading-tight">
						Gemini 3.5 · BrasilAPI · Maps
					</p>
					<p className="text-[9px] font-mono text-slate-400 leading-tight">
						PKI X.509 · Regra G-03 Ligada
					</p>
				</div>
			</div>

			{/* Operador Footer idêntico ao Penpot */}
			<div className="p-3 border-t border-slate-900 bg-slate-950">
				<Link
					to="/perfil"
					onClick={onClose}
					className="flex items-center gap-2.5 p-1.5 min-h-11 rounded-xl hover:bg-slate-900/80 transition-colors"
				>
					<div className="w-8 h-8 rounded-full bg-indigo-900/60 border border-indigo-500/40 flex items-center justify-center font-black text-[11px] text-indigo-300 font-mono shrink-0">
						KD
					</div>
					<div className="flex-1 min-w-0">
						<p className="text-xs font-bold text-white truncate">King Dev</p>
						<p className="text-[10px] text-slate-400 truncate font-mono">
							ADMIN · /perfil
						</p>
					</div>
				</Link>
			</div>
		</aside>
	);
}
