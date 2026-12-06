<script lang="ts">
	import { UserData, JWT } from '#lib/login_store.ts';
	import { browser } from '$app/env';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	if (browser) {
		$JWT = { token: '', userid: 0, valid: false };
		$UserData = { list: [], favourites: [], user: undefined };
		goto(resolve('/'));
	}
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>
