import { useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Sidebar from "../sidebar";
import Topbar from "../topbar";

export interface AppShellProps {
	children: ReactNode;
	title?: string;
	badge?: string;
	actions?: ReactNode;
	noTopbar?: boolean;
	noPadding?: boolean;
	fullWidth?: boolean;
}

const SIDEBAR_DRAWER_ID = "app-sidebar-drawer";

export default function AppShell({
	children,
	title,
	badge,
	actions,
	noTopbar = false,
	noPadding = false,
	fullWidth = false,
}: AppShellProps) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const currentPath = useRouterState({
		select: (state) => state.location.pathname,
	});

	// Fecha o drawer mobile automaticamente ao navegar entre rotas
	useEffect(() => {
		if (!currentPath) {
			return;
		}
		setSidebarOpen(false);
	}, [currentPath]);

	// Fecha com Escape e trava rolagem do fundo enquanto o drawer estiver aberto no mobile
	useEffect(() => {
		if (!sidebarOpen) {
			return;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setSidebarOpen(false);
			}
		};

		const previousOverflow = document.body.style.overflow;
		if (window.innerWidth < 1024) {
			document.body.style.overflow = "hidden";
		}

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [sidebarOpen]);

	return (
		<div className="min-h-dvh bg-slate-950 text-slate-200 font-sans grid grid-cols-1 lg:grid-cols-[16rem_minmax(0,1fr)]">
			{/* Mobile backdrop */}
			{sidebarOpen && (
				<button
					type="button"
					className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden cursor-pointer border-0 p-0"
					onClick={() => setSidebarOpen(false)}
					aria-label="Fechar navegação móvel"
				/>
			)}

			{/* Sidebar fixa no desktop */}
			<Sidebar
				id={SIDEBAR_DRAWER_ID}
				isOpen={sidebarOpen}
				onClose={() => setSidebarOpen(false)}
			/>

			{/* Conteúdo à direita */}
			<div className="flex flex-col min-w-0 bg-slate-950">
				{/* Topbar opcional — desativada em telas completas / redesenhadas como o Kanban */}
				{!noTopbar && (
					<Topbar
						title={title}
						badge={badge}
						sidebarOpen={sidebarOpen}
						drawerId={SIDEBAR_DRAWER_ID}
						onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
					/>
				)}

				{/* Botão flutuante para abrir sidebar em mobile quando não houver topbar */}
				{noTopbar && (
					<div className="sticky top-0 z-30 lg:hidden flex items-center justify-between gap-3 px-4 min-h-14 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
						<button
							type="button"
							onClick={() => setSidebarOpen((prev) => !prev)}
							aria-expanded={sidebarOpen}
							aria-controls={SIDEBAR_DRAWER_ID}
							aria-label={
								sidebarOpen
									? "Fechar menu de navegação"
									: "Abrir menu de navegação"
							}
							className="w-11 h-11 rounded-xl border border-slate-700/90 bg-slate-950/70 text-slate-200 hover:text-white hover:border-indigo-500/50 flex items-center justify-center transition-colors cursor-pointer"
						>
							{sidebarOpen ? (
								<X className="w-5 h-5" />
							) : (
								<Menu className="w-5 h-5" />
							)}
						</button>
						<span className="text-xs font-bold tracking-wider uppercase text-white">
							King Ops
						</span>
					</div>
				)}

				{!noTopbar && actions && (
					<div className="bg-slate-900/50 border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
						<div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full justify-end">
							{actions}
						</div>
					</div>
				)}

				<main
					className={`flex-1 w-full min-w-0 ${
						noPadding || fullWidth
							? "p-0"
							: "p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto"
					}`}
				>
					{children}
				</main>
			</div>
		</div>
	);
}
