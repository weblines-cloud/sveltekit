import { fail } from '@sveltejs/kit';
import { GREETING } from '$app/env/private';
import type { Actions, PageServerLoad } from './$types';

// GREETING is declared in src/env.ts and read when the app starts.
export const load: PageServerLoad = () => {
	return { greeting: GREETING };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const name = String((await request.formData()).get('name') ?? '').trim().slice(0, 50);
		if (!name) return fail(400, { error: 'Enter a name' });
		return { message: `Nice to meet you, ${name}!` };
	}
};
