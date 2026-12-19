// Older URL for the Stripe webhook. It ran a second copy of the handler, without the
// confirmation email. Kept so a Stripe endpoint still pointed here keeps working, now through
// the one handler.
export { POST } from "../webhook/route";
