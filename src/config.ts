/**
 * Single source of truth for canvas settings shared by every composition.
 * Change these to switch the whole project to 4K / 60fps / a different aspect ratio.
 */
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;

// Default duration (in seconds) for compositions that don't need a custom length.
export const DEFAULT_DURATION_IN_SECONDS = 5;
export const DEFAULT_DURATION_IN_FRAMES = DEFAULT_DURATION_IN_SECONDS * VIDEO_FPS;
