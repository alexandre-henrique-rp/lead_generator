export interface SidebarNavItem {
	label: string;
	to: string;
	icon: string;
	badge?: string;
	badgeColor?: string;
}

export const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
	{
		label: "Garimpo Multicanal",
		to: "/leads/garimpo",
		icon: "⛏️",
		badge: "3 motores",
		badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
	},
	{
		label: "Base de Leads",
		to: "/leads",
		icon: "👥",
		badge: "1.284",
		badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
	},
	{
		label: "Funil Kanban (D&D)",
		to: "/leads/funil",
		icon: "⊞",
		badge: "42 ativos",
		badgeColor: "bg-indigo-900/80 text-indigo-300 border-indigo-700",
	},
	{
		label: "Projetos & Sprints",
		to: "/projetos",
		icon: "📁",
		badge: "14",
		badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
	},
	{
		label: "Financeiro & Preços",
		to: "/financeiro",
		icon: "💰",
		badge: "G-03",
		badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
	},
	{
		label: "Configurações & PKI",
		to: "/configuracoes",
		icon: "⚙️",
		badge: "X.509",
		badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
	},
];

function normalizeSearchText(value: string): string {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.trim();
}

/**
 * Determina se um item da sidebar corresponde à rota atual.
 * `/leads` e `/leads/funil` exigem correspondência exata para não colidirem entre si.
 */
export function isSidebarRouteActive(
	itemTo: string,
	currentPath: string,
): boolean {
	if (itemTo === "/leads" || itemTo === "/leads/funil") {
		return currentPath === itemTo;
	}
	return currentPath === itemTo || currentPath.startsWith(`${itemTo}/`);
}

/**
 * Filtra os itens de navegação por rótulo ou badge ignorando acentos e maiúsculas.
 */
export function filterSidebarNavItems(
	items: readonly SidebarNavItem[],
	query: string,
): SidebarNavItem[] {
	const normalizedQuery = normalizeSearchText(query);
	if (!normalizedQuery) {
		return [...items];
	}

	return items.filter((item) => {
		const normalizedLabel = normalizeSearchText(item.label);
		const normalizedBadge = item.badge ? normalizeSearchText(item.badge) : "";
		return (
			normalizedLabel.includes(normalizedQuery) ||
			normalizedBadge.includes(normalizedQuery)
		);
	});
}
