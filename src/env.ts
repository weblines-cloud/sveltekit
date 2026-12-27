import { defineEnvVars } from '@sveltejs/kit/env';

// SvelteKit 3: every environment variable the app reads is declared here.
// static: false (the default) = read when the app starts, so changing it in
// the console needs only a restart. static: true = baked in at build time.
// Private variables are imported from $app/env/private (server code only).
export const variables = defineEnvVars({
	GREETING: {
		schema: (value) => value ?? 'Hello from Weblines'
	}
});
