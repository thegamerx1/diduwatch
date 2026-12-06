<script lang="ts">
	import { browser } from '$app/env';
	import { login_url } from '#lib/login_store.ts';

	// AniList OAuth lives on another origin, so goto() can't be used
	if (browser) {
		window.location.replace(login_url);
	}
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>
