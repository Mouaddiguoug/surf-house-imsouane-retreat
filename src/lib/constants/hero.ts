/**
 * The id of the sheet that slides up over the home hero. The hero is
 * pinned, so its own bottom edge never moves; the navbar watches this
 * sheet's top instead to know when to turn from transparent to sand. In a
 * plain module so the server page and the client navbar share one string.
 */
export const HERO_END_ID = "hero-end";

/**
 * When the home hero is pinned: wide enough for the booking card to sit
 * beside the title, tall enough for both under the navbar. Below that
 * the hero is taller than the screen and scrolls like any section. Must
 * match the `hero-pin` variant in globals.css.
 */
export const HERO_PINNED_QUERY = "(width >= 64rem) and (height >= 34rem)";

/**
 * The routes that open on a full-bleed hero with a sheet rising over it,
 * where the navbar starts transparent. Without the locale prefix.
 */
export const HERO_ROUTES: readonly string[] = ["/", "/foundation", "/custom-surf", "/golden-lines", "/original-stay"];
