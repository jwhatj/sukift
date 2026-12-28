// 日记数据配置
// 用于管理日记页面的数据

export interface DiaryItem {
	id: number;
	content: string;
	date: string;
	images?: string[];
	location?: string;
	mood?: string;
	tags?: string[];
}

// 站点公开更新记录
const diaryData: DiaryItem[] = [
	{
		id: 1,
		content: "个人博客已通过 GitHub Pages 公开部署，保留页面动效。技术文章改为 MiniMind 复试学习笔记，围绕张量、梯度下降、Transformer 与 KV Cache 逐步整理。",
		date: "2026-12-28",
		tags: ["博客", "MiniMind"],
	},
];

// 获取日记列表（按时间倒序）
export const getDiaryList = (limit?: number) => {
	const sortedData = [...diaryData].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);

	if (limit && limit > 0) {
		return sortedData.slice(0, limit);
	}

	return sortedData;
};

// 获取所有标签
export const getAllTags = () => {
	const tags = new Set<string>();
	diaryData.forEach((item) => {
		if (item.tags) {
			item.tags.forEach((tag) => tags.add(tag));
		}
	});
	return Array.from(tags).sort();
};
