import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Shared enter/exit opacity curve so every composition fades in on its first
 * frame and fades out before its last frame instead of popping or cutting.
 * Returns a 0-1 value you can multiply into opacity, scale, translate, etc.
 */
export const useEnterExitProgress = (exitDurationInFrames = 15): number => {
	const frame = useCurrentFrame();
	const {durationInFrames, fps} = useVideoConfig();

	const enter = spring({
		frame,
		fps,
		config: {damping: 200},
	});

	const exit = interpolate(
		frame,
		[durationInFrames - exitDurationInFrames, durationInFrames - 1],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return Math.min(enter, exit);
};
