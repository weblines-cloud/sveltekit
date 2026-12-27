import { json } from '@sveltejs/kit';

// Health checks: answer fast, touch nothing else.
export function GET() {
	return json({ status: 'ok' });
}
