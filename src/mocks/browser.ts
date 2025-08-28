// ======== DON'T TOUCH =========
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);
// ======== DON'T TOUCH =========
