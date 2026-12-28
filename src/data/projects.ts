// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "web" | "mobile" | "desktop" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	visitUrl?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
	showImage?: boolean;
}

export const projectsData: Project[] = [
	{
		id: "minimind-study",
		title: "MiniMind 复试学习与推理优化",
		description: "从张量、梯度下降与 Transformer 基础出发，计划复现 MiniMind 核心流程，建立完整 KV Cache 基线，并对动态缓存策略进行正确性与性能对照。参考练习已整理，真实模型优化仍待验证。",
		image: "",
		category: "other",
		techStack: ["Python", "PyTorch", "Transformer", "KV Cache"],
		status: "in-progress",
		visitUrl: "https://jwhatj.github.io/sukift/posts/minimind-journey/",
		startDate: "2026-12-25",
		featured: true,
		tags: ["深度学习", "复试准备", "推理优化"],
		showImage: false,
	},
	{
		id: "sukift",
		title: "fentian 个人博客",
		description: "以 Astro 为基础构建、由 GitHub Pages 托管的技术学习笔记站，记录 MiniMind 学习和实验进展。2026 年 12 月 28 日公开部署。",
		image: "",
		category: "web",
		techStack: ["Astro", "TypeScript", "Tailwind CSS", "Svelte"],
		status: "completed",
		sourceCode: "https://github.com/jwhatj/sukift",
		visitUrl: "https://jwhatj.github.io/sukift/",
		startDate: "2026-12-28",
		endDate: "2026-12-28",
		featured: true,
		tags: ["博客", "GitHub Pages"],
		showImage: false,
	},
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter(
		(p) => p.status === "completed",
	).length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return projectsData;
	}
	return projectsData.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
