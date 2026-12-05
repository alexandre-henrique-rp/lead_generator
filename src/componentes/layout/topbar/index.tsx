import { Menu, X } from "lucide-react";

export interface TopbarProps {
	onToggleSidebar?: () => void;
	sidebarOpen?: boolean;
	drawerId?: string;
	title?: string;
	badge?: string;
}

export default function Topbar({
	onToggleSidebar,
	sidebarOpen = false,
	drawerId = "app-sidebar-drawer",
	title,
	badge,
}: TopbarProps) {
	return (
		<header className="min-h-16 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-30 shadow-xs">
			<div className="flex items-center gap-3 min-w-0 flex-1">
				<button
					type="button"
					onClick={onToggleSidebar}
					aria-expanded={sidebarOpen}
					aria-controls={drawerId}
					aria-label={
						sidebarOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
					}
					className="lg:hidden w-11 h-11 rounded-xl border border-slate-700/90 bg-slate-950/70 text-slate-200 hover:text-white hover:border-indigo-500/50 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
				>
					{sidebarOpen ? (
						<X className="w-5 h-5" />
					) : (
						<Menu className="w-5 h-5" />
					)}
				</button>

				{title && (
					<div className="flex items-center gap-2 min-w-0">
						<h1 className="text-base md:text-lg font-bold text-slate-100 truncate">
							{title}
						</h1>
						{badge && (
							<span className="text-xs bg-slate-800 text-indigo-300 px-2 py-0.5 rounded font-mono border border-slate-700 shrink-0">
								{badge}
							</span>
						)}
					</div>
				)}
			</div>

			<div className="flex items-center gap-4 shrink-0">
				<div className="hidden sm:flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-1 rounded-md">
					<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
					<span>Sistema Operacional</span>
				</div>
			</div>
		</header>
	);
}
