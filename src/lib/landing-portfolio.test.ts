import { describe, expect, it } from "vitest";
import {
	BASE_QUOTE_PROJECT_OPTIONS,
	buildProjectWhatsappUrl,
	buildQuoteSelectOptions,
	EXPERTISE_ITEMS,
	filterPortfolioCases,
	getCycledIndex,
	KING_DEV_WHATSAPP_NUMBER,
	LANDING_PAGE_SEQUENCE,
	PORTFOLIO_CASES,
	resolveActiveSectionId,
	SMALL_PROJECT_OFFERS,
} from "./landing-portfolio";

describe("landing-portfolio", () => {
	it("contém a stack Full-Stack completa (Node.js, React, Golang, DevOps/Linux e AI Engineering) em EXPERTISE_ITEMS", () => {
		const combinedNames = EXPERTISE_ITEMS.map((item) => item.name).join(" ");
		expect(combinedNames).toContain("Node.js");
		expect(combinedNames).toContain("React");
		expect(combinedNames).toContain("Golang");
		expect(combinedNames).toContain("AI Engineering");
		expect(combinedNames).toContain("DevOps");
		expect(combinedNames).toContain("Linux");
	});

	it("retorna todos os cases quando a categoria selecionada é 'todos'", () => {
		const result = filterPortfolioCases(PORTFOLIO_CASES, "todos");
		expect(result).toHaveLength(PORTFOLIO_CASES.length);
	});

	it("filtra corretamente os cases por categoria específica", () => {
		const sistemas = filterPortfolioCases(PORTFOLIO_CASES, "sistemas");
		expect(sistemas.every((item) => item.category === "sistemas")).toBe(true);
		expect(sistemas.map((item) => item.id)).toEqual(["sisnato", "oidoutor"]);

		const fintech = filterPortfolioCases(PORTFOLIO_CASES, "fintech");
		expect(fintech.map((item) => item.id)).toEqual(["greeninvest"]);

		const automacao = filterPortfolioCases(PORTFOLIO_CASES, "automacao");
		expect(automacao.map((item) => item.id)).toEqual(["agente-ia"]);
	});

	it("gera link padrão de WhatsApp quando nenhum parâmetro é preenchido", () => {
		const url = buildProjectWhatsappUrl();
		expect(url).toContain(`https://wa.me/${KING_DEV_WHATSAPP_NUMBER}?text=`);
		const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
		expect(decoded).toContain("King Dev Tec");
	});

	it("monta mensagem estruturada no WhatsApp com nome, contato, projeto e mensagem", () => {
		const url = buildProjectWhatsappUrl({
			nome: "Carlos Silva",
			contato: "Pizzaria Bella",
			tipoProjeto: "Cardápio Digital + Pedido no WhatsApp",
			mensagem: "Preciso de catálogo com borda recheada e entrega por bairro.",
		});

		const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
		expect(decoded).toContain("*Nome:* Carlos Silva");
		expect(decoded).toContain("*Empresa/Contato:* Pizzaria Bella");
		expect(decoded).toContain(
			"*Interesse:* Cardápio Digital + Pedido no WhatsApp",
		);
		expect(decoded).toContain(
			"*Detalhes:* Preciso de catálogo com borda recheada e entrega por bairro.",
		);
	});

	it("mantém os 5 pacotes enxutos de pequenos projetos sem expor preço fixo ou CNPJ", () => {
		expect(SMALL_PROJECT_OFFERS).toHaveLength(5);
		for (const offer of SMALL_PROJECT_OFFERS) {
			expect(offer.title.length).toBeGreaterThan(5);
			expect(offer.features.length).toBeGreaterThanOrEqual(3);
			expect(offer.description).not.toMatch(/R\$\s*\d/);
			expect(offer.description).not.toMatch(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/);
		}
	});

	it("define sequência completa de página 01..09 com IDs únicos e rótulos curtos para mobile", () => {
		expect(LANDING_PAGE_SEQUENCE).toHaveLength(9);
		const ids = LANDING_PAGE_SEQUENCE.map((item) => item.id);
		expect(new Set(ids).size).toBe(9);
		expect(LANDING_PAGE_SEQUENCE.map((item) => item.step)).toEqual([
			"01",
			"02",
			"03",
			"04",
			"05",
			"06",
			"07",
			"08",
			"09",
		]);
		expect(ids[0]).toBe("topo");
		expect(ids[ids.length - 1]).toBe("contato");
		for (const item of LANDING_PAGE_SEQUENCE) {
			expect(item.shortLabel.trim().length).toBeGreaterThan(0);
			expect(item.label.trim().length).toBeGreaterThan(0);
		}
	});

	it("mantém opções canônicas no select e inclui assunto customizado sem duplicar", () => {
		const defaultOptions = buildQuoteSelectOptions(
			BASE_QUOTE_PROJECT_OPTIONS[0] ?? "",
		);
		expect(defaultOptions).toEqual([...BASE_QUOTE_PROJECT_OPTIONS]);

		for (const offer of SMALL_PROJECT_OFFERS) {
			expect(defaultOptions).toContain(offer.whatsappSubject);
		}

		const customSubject = "Projeto similar a: Agente IA de Vendas & Triagem";
		const withCustom = buildQuoteSelectOptions(customSubject);
		expect(withCustom[0]).toBe(customSubject);
		expect(withCustom).toHaveLength(BASE_QUOTE_PROJECT_OPTIONS.length + 1);

		const existingSubject = "Cardápio Digital + Pedido no WhatsApp";
		expect(buildQuoteSelectOptions(existingSubject)).toEqual([
			...BASE_QUOTE_PROJECT_OPTIONS,
		]);
		expect(buildQuoteSelectOptions("   ")).toEqual([
			...BASE_QUOTE_PROJECT_OPTIONS,
		]);
	});

	it("calcula índice circular seguro para carrossel de depoimentos", () => {
		expect(getCycledIndex(0, -1, 3)).toBe(2);
		expect(getCycledIndex(2, 1, 3)).toBe(0);
		expect(getCycledIndex(1, 1, 3)).toBe(2);
		expect(getCycledIndex(0, 1, 0)).toBe(0);
	});

	it("resolve a seção ativa por interseção e fallback de posição", () => {
		const sectionIds = LANDING_PAGE_SEQUENCE.map((item) => item.id);

		expect(
			resolveActiveSectionId(sectionIds, [
				{ id: "topo", isIntersecting: false, top: -600 },
				{ id: "sobre", isIntersecting: true, top: 80 },
				{ id: "pequenos-projetos", isIntersecting: true, top: 420 },
			]),
		).toBe("sobre");

		expect(
			resolveActiveSectionId(sectionIds, [
				{ id: "topo", isIntersecting: false, top: -900 },
				{ id: "sobre", isIntersecting: false, top: -200 },
				{ id: "pequenos-projetos", isIntersecting: false, top: 110 },
				{ id: "portfolio", isIntersecting: false, top: 700 },
			]),
		).toBe("pequenos-projetos");

		expect(resolveActiveSectionId([], [])).toBeNull();
	});
});
