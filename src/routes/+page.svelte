<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<main>
	<h1>{data.greeting}</h1>
	<p>SvelteKit with server-side rendering on Weblines Cloud.</p>

	<form method="POST" use:enhance>
		<input name="name" placeholder="Your name" autocomplete="off" />
		<button>Send</button>
	</form>
	{#if form?.error}<p class="error">{form.error}</p>{/if}
	{#if form?.message}<p>{form.message}</p>{/if}
</main>

<style>
	main {
		max-width: 36rem;
		margin: 4rem auto;
		padding: 0 1rem;
		font-family: system-ui, sans-serif;
	}
	.error {
		color: #c0392b;
	}
</style>
