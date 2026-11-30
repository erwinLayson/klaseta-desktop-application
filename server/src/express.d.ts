/** Extends Express types so handlers can attach the authenticated user to a request. */
import type { PublicUser } from "./modules/users/users.types.ts";

declare global {
    namespace Express {
        interface Request {
            user?: PublicUser;
        }
    }
}
