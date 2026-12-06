<script lang="ts">
	export let anime: Anime;
	// title of the watched anime this one follows
	export let prequel: string;
	export let favourite = false;

	const STATUS: Partial<Record<Status, [label: string, badge: string]>> = {
		RELEASING: ['Airing', 'badge-success'],
		FINISHED: ['Finished', 'badge-ghost'],
		HIATUS: ['On hiatus', 'badge-warning']
	};

	function released({ year, month }: FuzzyDate) {
		if (!year) return null;
		if (!month) return String(year);
		return new Date(year, month - 1).toLocaleString(undefined, { month: 'short', year: 'numeric' });
	}

	$: [statusLabel, statusBadge] = STATUS[anime.status] ?? [
		anime.status.toLowerCase(),
		'badge-ghost'
	];
	$: details = [
		anime.episodes ? `${anime.episodes} episode${anime.episodes === 1 ? '' : 's'}` : null,
		released(anime.start)
	].filter(Boolean);
</script>

<a
	href="https://anilist.co/anime/{anime.id}"
	target="_blank"
	rel="noopener noreferrer"
	class="group flex gap-4 rounded-xl bg-base-100 p-3 shadow-md ring-1 ring-white/5 transition-shadow hover:shadow-xl hover:ring-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
>
	<div class="aspect-[2/3] w-20 shrink-0 self-start overflow-hidden rounded-lg bg-base-300">
		<img
			src={anime.cover}
			alt=""
			loading="lazy"
			class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
		/>
	</div>
	<div class="flex min-w-0 flex-1 flex-col">
		<p class="flex items-center gap-1 text-xs text-base-content/60">
			{#if favourite}
				<svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0 fill-error" aria-label="Favourite">
					<path
						d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"
					/>
				</svg>
			{/if}
			<span class="truncate">Sequel to {prequel}</span>
		</p>
		<h2
			class="mt-0.5 line-clamp-2 font-semibold leading-snug text-white/90 transition-colors group-hover:text-accent"
			title={anime.title}
		>
			{anime.title}
		</h2>
		<div class="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
			<span class="badge badge-sm {statusBadge}">{statusLabel}</span>
			{#if anime.averageScore}
				<span class="badge badge-sm badge-outline gap-1">
					<svg viewBox="0 0 24 24" class="h-3 w-3 fill-current" aria-hidden="true">
						<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
					</svg>
					{anime.averageScore}%
				</span>
			{/if}
		</div>
		{#if details.length > 0}
			<p class="mt-1.5 text-xs text-base-content/60">{details.join(' · ')}</p>
		{/if}
	</div>
</a>
