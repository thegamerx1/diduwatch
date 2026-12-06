<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Did U Watch</title>
</svelte:head>

<div class="hero min-h-screen bg-base-200">
	<div class="hero-content text-center">
		<div class="max-w-md">
			<h1 class="text-5xl font-bold">Did U Watch</h1>
			<p class="py-6">Did you forget to watch the new seasons?</p>
			<a class="btn btn-primary" href={resolve('/login')}>
				<svg width="48" height="48">
					<image xlink:href="https://anilist.co/img/icons/icon.svg" width="48" height="48" />
				</svg>
				Login
			</a>
		</div>
	</div>
</div>
