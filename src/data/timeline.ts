import type { TimelineItem } from "../components/features/timeline/types";

export const timelineData: TimelineItem[] = [
	{
		id: "blog-public-launch",
		title: "个人博客公开上线",
		description: "博客通过 GitHub Pages 完成公开部署，记录技术学习与实践。",
		type: "project",
		startDate: "2026-12-28",
		endDate: "2026-12-28",
		skills: ["Astro", "GitHub Pages"],
		achievements: ["修复部署环境兼容问题", "完成构建及公开访问验证", "发布 MiniMind 学习笔记"],
		links: [
			{ name: "博客首页", url: "https://jwhatj.github.io/sukift/", type: "website" },
			{ name: "GitHub 仓库", url: "https://github.com/jwhatj/sukift", type: "project" },
		],
		icon: "material-symbols:code",
		color: "#2563eb",
		featured: true,
	},
	{
		id: "minimind-learning",
		title: "MiniMind 复试学习计划",
		description: "规划深度学习基础、微型 GPT、MiniMind 源码和 KV Cache 推理优化的分阶段学习路线。",
		type: "project",
		startDate: "2026-12-25",
		skills: ["Python", "Transformer", "KV Cache"],
		achievements: ["整理了基础学习与实验验证路线", "准备了张量练习、梯度下降参考实验和缓存筛选示例"],
		links: [
			{ name: "MiniMind 学习路线", url: "https://jwhatj.github.io/sukift/posts/minimind-journey/", type: "website" },
		],
		icon: "material-symbols:school",
		color: "#0891b2",
		featured: true,
	},
];
