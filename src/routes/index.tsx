import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import LandingAboutStack from "#/componentes/orquestracao/landing-about-stack";
import LandingContactFooter, {
	LandingFloatingWhatsapp,
	LandingFooter,
} from "#/componentes/orquestracao/landing-contact-footer";
import LandingHeader from "#/componentes/orquestracao/landing-header";
import LandingHero from "#/componentes/orquestracao/landing-hero";
import LandingPortfolio from "#/componentes/orquestracao/landing-portfolio";
import LandingProofFaq from "#/componentes/orquestracao/landing-proof-faq";
import LandingSmallProjects from "#/componentes/orquestracao/landing-small-projects";
import LandingSolutionsProcess from "#/componentes/orquestracao/landing-solutions-process";
import {
	BASE_QUOTE_PROJECT_OPTIONS,
	buildProjectWhatsappUrl,
	filterPortfolioCases,
	LANDING_PAGE_SEQUENCE,
	PORTFOLIO_CASES,
	type ProjectCategory,
	resolveActiveSectionId,
} from "#/lib/landing-portfolio";

const structuredDataJsonLd = JSON.stringify({
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Person",
			name: "Alexandre Henrique",
			jobTitle:
				"Engenheiro de Software Full-Stack & AI Engineer (Node.js, React, Golang, DevOps, Linux)",
			url: "https://kingdevtec.com",
			knowsAbout: [
				"Node.js",
				"React",
				"Golang",
				"DevOps",
				"Linux",
				"AI Engineering",
				"TypeScript",
				"PostgreSQL",
			],
			sameAs: [
				"https://github.com/alexandre-henrique-rp",
				"https://www.linkedin.com/in/dev-alexandre-henrique",
			],
			worksFor: {
				"@type": "Organization",
				name: "King Dev Tec",
			},
		},
		{
			"@type": "ProfessionalService",
			name: "King Dev Tec — Alexandre Henrique",
			description:
				"Portfólio de engenharia de software, venda de pequenos projetos de entrega rápida (cardápio digital, agendamento online, landing pages, bots WhatsApp) e desenvolvimento de sistemas sob medida e MVPs.",
			areaServed: "BR",
			url: "https://kingdevtec.com",
			email: "contato@kingdevtec.com",
			telephone: "+55-16-99602-9107",
		},
	],
});

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{
				title:
					"Alexandre Henrique · King Dev Tec | Desenvolvedor Independente, Pequenos Projetos & Sistemas Sob Medida",
			},
			{
				name: "description",
				content:
					"Portfólio oficial de Alexandre Henrique (King Dev Tec). Venda de pequenos projetos de entrega rápida (Cardápio Digital, Agendamento, Sites, Bots WhatsApp) e engenharia de sistemas sob medida, SaaS e MVPs.",
			},
			{
				name: "keywords",
				content:
					"desenvolvedor full stack, nodejs, react, golang, devops, linux, ai engineer, engenharia de ia, portfólio desenvolvedor independente, pequenos projetos web, sistemas sob medida, King Dev Tec, Alexandre Henrique",
			},
			{
				property: "og:title",
				content:
					"Alexandre Henrique · King Dev Tec — Portfólio, Pequenos Projetos & Engenharia de Software",
			},
			{
				property: "og:description",
				content:
					"Soluções digitais sob medida: de projetos rápidos para comércios e clínicas a ERPs, fintechs e MVPs escaláveis direto com o desenvolvedor.",
			},
			{
				property: "og:image",
				content: "/alexandre-hero.webp",
			},
		],
	}),
	component: LandingPage,
});

function LandingPage() {
	const [activeSectionId, setActiveSectionId] = useState<string>(
		LANDING_PAGE_SEQUENCE[0]?.id ?? "topo",
	);
	const [openFaq, setOpenFaq] = useState<number | null>(0);
	const [activeCategory, setActiveCategory] =
		useState<ProjectCategory>("todos");
	const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
	const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

	// Estado do formulário interativo de contato/orçamento
	const [nome, setNome] = useState("");
	const [contato, setContato] = useState("");
	const [tipoProjeto, setTipoProjeto] = useState(
		BASE_QUOTE_PROJECT_OPTIONS[0] ??
			"Pequeno Projeto: Cardápio / Agendamento / Site / Catálogo",
	);
	const [mensagem, setMensagem] = useState("");

	const whatsappUrl = buildProjectWhatsappUrl();
	const filteredCases = filterPortfolioCases(PORTFOLIO_CASES, activeCategory);

	// Acompanha a seção visível da sequência 01..09 para destacar na navegação desktop e trilha mobile
	useEffect(() => {
		const sectionIds = LANDING_PAGE_SEQUENCE.map((section) => section.id);
		const elements = sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) {
			return;
		}

		const visibilityMap = new Map<
			string,
			{ isIntersecting: boolean; top: number }
		>();

		const syncActiveSection = () => {
			const entries = elements.map((el) => {
				const state = visibilityMap.get(el.id);
				return {
					id: el.id,
					isIntersecting: state?.isIntersecting ?? false,
					top: el.getBoundingClientRect().top,
				};
			});
			const nextActive = resolveActiveSectionId(sectionIds, entries);
			if (nextActive) {
				setActiveSectionId(nextActive);
			}
		};

		if (typeof IntersectionObserver === "undefined") {
			syncActiveSection();
			return;
		}

		const observer = new IntersectionObserver(
			(observerEntries) => {
				for (const entry of observerEntries) {
					visibilityMap.set(entry.target.id, {
						isIntersecting: entry.isIntersecting,
						top: entry.boundingClientRect.top,
					});
				}
				syncActiveSection();
			},
			{
				rootMargin: "-18% 0px -55% 0px",
				threshold: [0, 0.15, 0.4],
			},
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	}, []);

	const handleToggleFaq = useCallback((index: number) => {
		setOpenFaq((current) => (current === index ? null : index));
	}, []);

	const handleSelectProjectForQuote = useCallback((subject: string) => {
		setTipoProjeto(subject);
		setMobileMenuOpen(false);
		const contactSection = document.getElementById("contato");
		if (contactSection) {
			contactSection.scrollIntoView({ behavior: "smooth" });
		}
	}, []);

	const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const targetUrl = buildProjectWhatsappUrl({
			nome,
			contato,
			tipoProjeto,
			mensagem,
		});
		window.open(targetUrl, "_blank", "noopener,noreferrer");
	};

	return (
		<div className="landing-shell bg-black text-slate-200 font-sans selection:bg-indigo-500/30 relative">
			{/* Dados estruturados SEO JSON-LD */}
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático de SEO
				dangerouslySetInnerHTML={{ __html: structuredDataJsonLd }}
			/>

			{/* Tech Grid Background + Ambient Lighting contidos sem vazar horizontalmente */}
			<div className="landing-bg-layer" aria-hidden="true">
				<div className="landing-bg-grid" />
				<div className="absolute top-0 left-1/4 w-[min(680px,90vw)] h-[420px] bg-indigo-600/15 blur-[150px] rounded-full" />
				<div className="absolute top-28 right-1/4 w-[min(520px,85vw)] h-[520px] bg-pink-600/10 blur-[150px] rounded-full" />
				<div className="absolute top-2/3 left-0 w-[min(500px,85vw)] h-[500px] bg-indigo-900/15 blur-[160px] rounded-full" />
			</div>

			{/* Navegação Sticky + Trilha Rápida Mobile */}
			<LandingHeader
				activeSectionId={activeSectionId}
				mobileMenuOpen={mobileMenuOpen}
				onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
				onCloseMobileMenu={() => setMobileMenuOpen(false)}
			/>

			{/* Sequência de Página (01 → 09) em CSS Grid com espaçamento fluido */}
			<main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-24 landing-section-stack">
				{/* 01 · Hero */}
				<LandingHero whatsappUrl={whatsappUrl} />

				{/* 02 · Sobre & Stack */}
				<LandingAboutStack whatsappUrl={whatsappUrl} />

				{/* 03 · Pequenos Projetos & Entregas Rápidas */}
				<LandingSmallProjects
					whatsappUrl={whatsappUrl}
					onSelectProjectForQuote={handleSelectProjectForQuote}
				/>

				{/* 04 · Portfólio & Cases em Produção */}
				<LandingPortfolio
					activeCategory={activeCategory}
					filteredCases={filteredCases}
					onSelectCategory={setActiveCategory}
					onSelectProjectForQuote={handleSelectProjectForQuote}
				/>

				{/* 05 · Sistemas Sob Medida & MVPs + 06 · Processo de Trabalho */}
				<LandingSolutionsProcess
					onSelectProjectForQuote={handleSelectProjectForQuote}
				/>

				{/* 07 · Depoimentos & Garantias + 08 · Perguntas Frequentes */}
				<LandingProofFaq
					activeTestimonial={activeTestimonial}
					onSelectTestimonial={setActiveTestimonial}
					openFaq={openFaq}
					onToggleFaq={handleToggleFaq}
					whatsappUrl={whatsappUrl}
				/>

				{/* 09 · Contato & Formulário de Orçamento */}
				<LandingContactFooter
					whatsappUrl={whatsappUrl}
					nome={nome}
					contato={contato}
					tipoProjeto={tipoProjeto}
					mensagem={mensagem}
					onChangeNome={setNome}
					onChangeContato={setContato}
					onChangeTipoProjeto={setTipoProjeto}
					onChangeMensagem={setMensagem}
					onSubmit={handleContactSubmit}
				/>
			</main>

			{/* Rodapé com proteção de Safe Area para Mobile Web */}
			<LandingFooter />

			{/* Botão Flutuante de WhatsApp com Safe Area */}
			<LandingFloatingWhatsapp whatsappUrl={whatsappUrl} />
		</div>
	);
}
