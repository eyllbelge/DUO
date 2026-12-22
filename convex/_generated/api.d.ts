/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as duo from "../duo.js";
import type * as goals from "../goals.js";
import type * as lib_auth from "../lib/auth.js";
import type * as lib_badges from "../lib/badges.js";
import type * as lib_dates from "../lib/dates.js";
import type * as lib_duoBonus from "../lib/duoBonus.js";
import type * as lib_rules from "../lib/rules.js";
import type * as lib_streak from "../lib/streak.js";
import type * as nudges from "../nudges.js";
import type * as pairs from "../pairs.js";
import type * as progress from "../progress.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  duo: typeof duo;
  goals: typeof goals;
  "lib/auth": typeof lib_auth;
  "lib/badges": typeof lib_badges;
  "lib/dates": typeof lib_dates;
  "lib/duoBonus": typeof lib_duoBonus;
  "lib/rules": typeof lib_rules;
  "lib/streak": typeof lib_streak;
  nudges: typeof nudges;
  pairs: typeof pairs;
  progress: typeof progress;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
