<script lang="ts">
	import I18nKey from "@i18n/i18nKey";
	import { i18n } from "@i18n/translation";
	import { onMount } from "svelte";
	import { compareStudyOrder } from "../../../utils/post-order";

	export let tags: string[];
	export let categories: string[];
	export let sortedPosts: Post[] = [];

	const params = new URLSearchParams(window.location.search);
	tags = params.has("tag") ? params.getAll("tag") : [];
	categories = params.has("category") ? params.getAll("category") : [];
	const uncategorized = params.get("uncategorized");

	interface Post {
		id: string;
		url?: string; // 预计算的文章 URL
		data: {
			title: string;
			tags: string[];
			category?: string;
			published: Date;
			priority?: number;
			alias?: string;
			permalink?: string; // 自定义固定链接
		};
	}

	interface Group {
		key: string;
		label: string;
		posts: Post[];
	}

	let groups: Group[] = [];

	function formatDate(date: Date) {
		const month = (date.getMonth() + 1).toString().padStart(2, "0");
		const day = date.getDate().toString().padStart(2, "0");
		return `${month}-${day}`;
	}

	function formatTag(tagList: string[]) {
		return tagList.map((t) => `#${t}`).join(" ");
	}

	onMount(async () => {
		let filteredPosts: Post[] = sortedPosts;

		if (tags.length > 0) {
			filteredPosts = filteredPosts.filter(
				(post) =>
					Array.isArray(post.data.tags) &&
					post.data.tags.some((tag) => tags.includes(tag)),
			);
		}

		if (categories.length > 0) {
			filteredPosts = filteredPosts.filter(
				(post) =>
					post.data.category &&
					categories.includes(post.data.category),
			);
		}

		if (uncategorized) {
			filteredPosts = filteredPosts.filter((post) => !post.data.category);
		}

		// 系列课程按章次分组并按学习顺序展示；普通文章依然按年份归档。
		filteredPosts = filteredPosts.slice().sort(compareStudyOrder);
		const grouped = new Map<string, Group>();
		for (const post of filteredPosts) {
			const isCourse = post.data.priority !== undefined && !!post.data.category;
			const label = isCourse ? post.data.category! : String(post.data.published.getFullYear());
			const key = (isCourse ? "course:" : "year:") + label;
			if (!grouped.has(key)) grouped.set(key, { key, label, posts: [] });
			grouped.get(key)!.posts.push(post);
		}
		groups = [...grouped.values()];
	});
</script>

<div class="card-base px-8 py-6">
	{#each groups as group (group.key)}
		<div>
			<div class="flex flex-row flex-wrap w-full items-center gap-3 py-4 mt-1 text-left">
				<span class="w-2 h-2 rounded-full bg-[var(--primary)]"></span>
				<span class="text-lg font-bold text-75">{group.label}</span>
				<span class="text-xs rounded-md px-2 py-1 bg-[var(--btn-regular-bg)] text-[var(--btn-content)]">
					{group.posts.length}{i18n(group.posts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)}
				</span>
			</div>

			{#each group.posts as post}
				<a
					href={post.url || `/posts/${post.id}/`}
					aria-label={post.data.title}
					class="group btn-plain !block h-10 w-full rounded-lg hover:text-[initial]"
				>
					<div
						class="flex flex-row justify-start items-center h-full"
					>
						<!-- date -->
						<div
							class="w-[15%] md:w-[10%] transition text-sm text-right text-50"
						>
							{post.data.priority !== undefined ? String(post.data.priority).padStart(2, "0") : formatDate(post.data.published)}
						</div>

						<!-- dot and line -->
						<div
							class="w-[15%] md:w-[10%] relative dash-line h-full flex items-center"
						>
							<div
								class="transition-all mx-auto w-1 h-1 rounded group-hover:h-5
                       bg-[oklch(0.5_0.05_var(--hue))] group-hover:bg-[var(--primary)]
                       outline outline-4 z-50
                       outline-[var(--card-bg)]
                       group-hover:outline-[var(--btn-plain-bg-hover)]
                       group-active:outline-[var(--btn-plain-bg-active)]"
							></div>
						</div>

						<!-- post title -->
						<div
							class="w-[70%] md:max-w-[65%] md:w-[65%] text-left font-bold
                     group-hover:translate-x-1 transition-all group-hover:text-[var(--primary)]
                     text-75 pr-8 whitespace-nowrap overflow-ellipsis overflow-hidden"
						>
							{post.data.title}
						</div>

						<!-- tag list -->
						<div
							class="hidden md:block md:w-[15%] text-left text-sm transition
                     whitespace-nowrap overflow-ellipsis overflow-hidden text-30"
						>
							{formatTag(post.data.tags)}
						</div>
					</div>
				</a>
			{/each}
		</div>
	{/each}
</div>
