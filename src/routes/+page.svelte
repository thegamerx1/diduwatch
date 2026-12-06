<script lang="ts">
	import { resolve } from '$app/paths';

	const SITE = 'https://thegamerx1.github.io/diduwatch/';
	const TITLE = 'Did U Watch: find anime sequels you missed';
	const DESCRIPTION =
		'Log in with AniList and see every sequel of the anime you finished that is already out and you have not started yet.';
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<link rel="canonical" href={SITE} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Did U Watch" />
	<meta property="og:url" content={SITE} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content="{SITE}og.png" />
	<meta property="og:image:width" content="875" />
	<meta property="og:image:height" content="455" />
	<meta property="og:image:alt" content="Did U Watch: did you forget to watch the new seasons?" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="hero min-h-screen bg-base-200">
	<div class="hero-content text-center">
		<div class="max-w-md">
			<h1 class="text-5xl font-bold">Did U Watch</h1>
			<p class="pt-6 text-xl">Did you forget to watch the new seasons?</p>
			<p class="pb-6 pt-2 text-base-content/70">
				Log in with AniList and see every sequel of the anime you finished that's already out and
				you haven't started yet.
			</p>
			<a class="btn btn-primary" href={resolve('/login')}>
				<svg width="48" height="48">
					<image xlink:href="https://anilist.co/img/icons/icon.svg" width="48" height="48" />
				</svg>
				Log in with AniList
			</a>
		</div>
	</div>
</div>
