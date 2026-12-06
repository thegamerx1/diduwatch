<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { browser } from '$app/env';
	import { tweened } from 'svelte/motion';

	import { JWT, UserData, loadUserData } from '#lib/login_store.ts';
	import { getAnimeData, GraphError } from '#lib/api.ts';

	import AnimeItem from '#lib/AnimeItem.svelte';

	interface Sequel {
		anime: Anime;
		prequel: string;
		favourite: boolean;
	}

	const FILTER_WATCH: MediaListStatus[] = ['COMPLETED', 'CURRENT', 'REPEATING'];
	const FILTER_VALID: MediaListStatus[] = ['COMPLETED', 'REPEATING'];
	const FILTER_LIVE: Status[] = ['FINISHED', 'RELEASING'];

	// unknown dates sort as the oldest
	const dateKey = ({ year, month, day }: FuzzyDate) =>
		(year ?? 0) * 10000 + (month ?? 0) * 100 + (day ?? 0);

	const SORTS = {
		newest: {
			label: 'Newest first',
			compare: (a: Sequel, b: Sequel) => dateKey(b.anime.start) - dateKey(a.anime.start)
		},
		score: {
			label: 'Highest rated',
			compare: (a: Sequel, b: Sequel) => (b.anime.averageScore ?? 0) - (a.anime.averageScore ?? 0)
		},
		title: {
			label: 'Title',
			compare: (a: Sequel, b: Sequel) => a.anime.title.localeCompare(b.anime.title)
		}
	};

	let sequels: Sequel[] = [];
	// HIATUS and the rest never get here, FILTER_LIVE drops them
	const FILTERS = {
		all: { label: 'All', match: () => true },
		airing: { label: 'Airing', match: (s: Sequel) => s.anime.status === 'RELEASING' },
		finished: { label: 'Finished', match: (s: Sequel) => s.anime.status === 'FINISHED' }
	};

	let sort: keyof typeof SORTS = 'newest';
	let filter: keyof typeof FILTERS = 'all';
	let loading = true;
	let error = '';

	const barprogress = tweened(0);

	$: sorted = sequels.filter(FILTERS[filter].match).sort(SORTS[sort].compare);

	if (browser) {
		if (!$JWT.valid) {
			goto(resolve('/login'));
		} else {
			getData();
		}
	}

	async function getData() {
		sequels = [];
		error = '';
		loading = true;
		barprogress.set(0, { duration: 0 });

		// after a reload only the token is restored
		if ($UserData.list.length === 0) {
			try {
				await loadUserData($JWT.token, $JWT.userid);
			} catch {
				// most likely an expired or revoked token
				$JWT = { userid: NaN, token: '', valid: false };
				goto(resolve('/login'));
				return;
			}
		}

		const ids = $UserData.list.filter((x) => FILTER_VALID.includes(x.status)).map((x) => x.id);
		const watched = new Set(
			$UserData.list.filter((x) => FILTER_WATCH.includes(x.status)).map((x) => x.id)
		);
		// a sequel can be related to more than one watched anime
		const shown = new Set<number>();

		try {
			for await (const { animes, progress } of getAnimeData($JWT.token, ids)) {
				$barprogress = progress;
				const found: Sequel[] = [];
				for (const anim of animes) {
					if (!watched.has(anim.id)) continue;
					// sequels that are out and not watched, whether or not they are on the list
					for (const rel of anim.relations) {
						if (
							rel.relationType === 'SEQUEL' &&
							FILTER_LIVE.includes(rel.status) &&
							!watched.has(rel.id) &&
							!shown.has(rel.id)
						) {
							shown.add(rel.id);
							found.push({
								anime: rel,
								prequel: anim.title,
								favourite: $UserData.favourites.includes(anim.id)
							});
						}
					}
				}
				sequels = [...sequels, ...found];
			}
		} catch (e) {
			error = e instanceof GraphError ? e.errors.join(', ') : String(e);
		}
		loading = false;
	}
</script>

<svelte:head>
	<title>Your sequels · Did U Watch</title>
</svelte:head>

<div class="h-1 w-full">
	{#if loading}
		<div class="h-full bg-accent transition-[width]" style="width: {$barprogress}%"></div>
	{/if}
</div>

<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
	<div class="mb-5 flex flex-wrap items-end justify-between gap-3">
		<div>
			<h1 class="text-2xl font-bold text-white/90">Sequels you haven't watched</h1>
			<p class="text-sm text-base-content/60">
				{#if loading}
					Checking your list…
				{:else if sequels.length > 0}
					{sequels.length}
					{sequels.length === 1 ? 'sequel' : 'sequels'} already out
				{/if}
			</p>
		</div>
		{#if sequels.length > 1}
			<div class="flex flex-wrap items-center gap-3">
				<div class="btn-group" role="group" aria-label="Filter by status">
					{#each Object.entries(FILTERS) as [key, { label, match }] (key)}
						<button
							class="btn btn-sm normal-case"
							class:btn-active={filter === key}
							aria-pressed={filter === key}
							on:click={() => (filter = key as keyof typeof FILTERS)}
						>
							{label}
							<span class="ml-1.5 opacity-60">{sequels.filter(match).length}</span>
						</button>
					{/each}
				</div>
				<label class="flex items-center gap-2 text-sm">
					<span class="text-base-content/60">Sort by</span>
					<select class="select select-bordered select-sm" bind:value={sort}>
						{#each Object.entries(SORTS) as [key, { label }] (key)}
							<option value={key}>{label}</option>
						{/each}
					</select>
				</label>
			</div>
		{/if}
	</div>

	{#if error}
		<div class="alert alert-error mb-5 shadow-lg">
			<div>
				<span>Couldn't load your sequels from AniList: {error}</span>
			</div>
			<div class="flex-none">
				<button class="btn btn-sm" on:click={getData}>Try again</button>
			</div>
		</div>
	{/if}

	{#if sorted.length > 0 || loading}
		<div class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4">
			{#each sorted as { anime, prequel, favourite } (anime.id)}
				<AnimeItem {anime} {prequel} {favourite} />
			{/each}
			{#if loading && sorted.length === 0}
				{#each [1, 2, 3, 4, 5, 6] as n (n)}
					<div class="flex animate-pulse gap-4 rounded-xl bg-base-100 p-3" aria-hidden="true">
						<div class="aspect-[2/3] w-20 rounded-lg bg-base-300"></div>
						<div class="flex-1 space-y-2 py-1">
							<div class="h-3 w-1/2 rounded bg-base-300"></div>
							<div class="h-4 w-4/5 rounded bg-base-300"></div>
							<div class="h-4 w-1/4 rounded bg-base-300"></div>
						</div>
					</div>
				{/each}
			{/if}
		</div>
	{:else if sequels.length > 0}
		<div class="py-20 text-center">
			<h2 class="text-xl font-semibold">No {FILTERS[filter].label.toLowerCase()} sequels</h2>
			<button class="link mt-2 text-base-content/60" on:click={() => (filter = 'all')}>
				Show all {sequels.length}
			</button>
		</div>
	{:else if !error}
		<div class="py-20 text-center">
			<h2 class="text-xl font-semibold">You're all caught up</h2>
			<p class="mt-2 text-base-content/60">
				None of the anime you finished have a new season out that you haven't started.
			</p>
		</div>
	{/if}
</main>
