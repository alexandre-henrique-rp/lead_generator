import { describe, expect, it } from "vitest";
import {
	filterSidebarNavItems,
	isSidebarRouteActive,
	SIDEBAR_NAV_ITEMS,
} from "./utils";

describe("sidebar utils", () => {
	it("define as 6 rotas principais com caminhos únicos", () => {
		expect(SIDEBAR_NAV_ITEMS).toHaveLength(6);
		const routes = SIDEBAR_NAV_ITEMS.map((item) => item.to);
		expect(new Set(routes).size).toBe(6);
		for (const item of SIDEBAR_NAV_ITEMS) {
			expect(item.to.startsWith("/")).toBe(true);
			expect(item.label.trim().length).toBeGreaterThan(0);
		}
	});

	it("identifica rota ativa sem confundir /leads com /leads/funil ou /leads/garimpo", () => {
		expect(isSidebarRouteActive("/leads", "/leads")).toBe(true);
		expect(isSidebarRouteActive("/leads", "/leads/funil")).toBe(false);
		expect(isSidebarRouteActive("/leads", "/leads/garimpo")).toBe(false);

		expect(isSidebarRouteActive("/leads/funil", "/leads/funil")).toBe(true);
		expect(isSidebarRouteActive("/leads/funil", "/leads")).toBe(false);

		expect(isSidebarRouteActive("/projetos", "/projetos")).toBe(true);
		expect(isSidebarRouteActive("/projetos", "/projetos/abc-123")).toBe(true);
		expect(isSidebarRouteActive("/financeiro", "/financeiro/precos")).toBe(
			true,
		);
		expect(isSidebarRouteActive("/configuracoes", "/perfil")).toBe(false);
	});

	it("filtra módulos ignorando acentos, maiúsculas e buscando por badge", () => {
		expect(filterSidebarNavItems(SIDEBAR_NAV_ITEMS, "")).toHaveLength(6);
		expect(filterSidebarNavItems(SIDEBAR_NAV_ITEMS, "   ")).toHaveLength(6);

		const byAccents = filterSidebarNavItems(SIDEBAR_NAV_ITEMS, "configuracoes");
		expect(byAccents.map((item) => item.to)).toEqual(["/configuracoes"]);

		const byBadge = filterSidebarNavItems(SIDEBAR_NAV_ITEMS, "g-03");
		expect(byBadge.map((item) => item.to)).toEqual(["/financeiro"]);

		const empty = filterSidebarNavItems(SIDEBAR_NAV_ITEMS, "inexistente");
		expect(empty).toEqual([]);
	});
});
